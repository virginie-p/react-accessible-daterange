"use client";

import { text } from '@/app/i18n/wording';
import { useMemo, useState } from "react";

export type DayDescriptor = {
    date: Date;
    iso: string;
    label: string;
    ariaLabel: string;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelectedStart: boolean;
    isSelectedEnd: boolean;
    isInRange: boolean;
    isDisabled: boolean;
};

type Week = DayDescriptor[];

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const BASE_WEEKDAY_LABELS = [
    { short: "Su", long: "Sunday" },
    { short: "Mo", long: "Monday" },
    { short: "Tu", long: "Tuesday" },
    { short: "We", long: "Wednesday" },
    { short: "Th", long: "Thursday" },
    { short: "Fr", long: "Friday" },
    { short: "Sa", long: "Saturday" },
];

const FRENCH_WEEKDAY_LABELS = [
    { short: "Di", long: "Dimanche" },
    { short: "Lu", long: "Lundi" },
    { short: "Ma", long: "Mardi" },
    { short: "Me", long: "Mercredi" },
    { short: "Je", long: "Jeudi" },
    { short: "Ve", long: "Vendredi" },
    { short: "Sa", long: "Samedi" },
];

export type UseRangePickerOptions = {
    weekStartsOn?: WeekdayIndex;
    locale?: "en-US" | "fr-FR";
};

export const useRangePicker = (options?: UseRangePickerOptions) => {
    const normalizedWeekStartsOn = normalizeWeekIndex(options?.weekStartsOn ?? 0);
    const today = useMemo(() => stripTime(new Date()), []);
    const [viewDate, setViewDate] = useState<Date>(() => stripTime(new Date()));
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [hoveredDate, setHoveredDateState] = useState<Date | null>(null);

    const weekdayLabels = useMemo(() => rotateWeekdays(normalizedWeekStartsOn, options?.locale), [normalizedWeekStartsOn, options?.locale]);
    const weeks = useMemo(() => {
        return buildCalendar(viewDate, { startDate, endDate, hoveredDate, today }, normalizedWeekStartsOn);
    }, [viewDate, startDate, endDate, hoveredDate, today, normalizedWeekStartsOn]);

    const monthLabel = useMemo(() => {
        return viewDate.toLocaleDateString(options?.locale ?? "en-US", { month: "long", year: "numeric" });
    }, [viewDate, options?.locale]);

    const moveMonth = (step: number) => {
        setViewDate((current) => stripTime(new Date(current.getFullYear(), current.getMonth() + step, 1)));
    };

    const selectDate = (date: Date) => {
        const normalized = stripTime(date);

        if (normalized < today) {
            return;
        }

        if (!startDate || (startDate && endDate)) {
            setStartDate(normalized);
            setEndDate(null);
            return;
        }

        if (startDate && !endDate) {
            if (normalized < startDate) {
                setEndDate(startDate);
                setStartDate(normalized);
            } else if (normalized.getTime() === startDate.getTime()) {
                setEndDate(normalized);
            } else {
                setEndDate(normalized);
            }
        }
    };

    const setHoveredDate = (next: Date | null) => {
        if (!next) {
            setHoveredDateState(null);
            return;
        }

        const normalized = stripTime(next);
        if (normalized < today) {
            return;
        }

        setHoveredDateState(normalized);
    };

    const liveMessage = useMemo(() => {
        if (startDate && endDate) {
            const nights = diffInDays(startDate, endDate);
            return text[options?.locale ?? "en-US"].liveMessage.rangeSelected(formatFullDate(startDate, options?.locale), formatFullDate(endDate, options?.locale), nights);
        }
        if (startDate && hoveredDate && hoveredDate > startDate) {
            const nights = diffInDays(startDate, hoveredDate);
            return text[options?.locale ?? "en-US"].liveMessage.selectingRange(nights, formatFullDate(hoveredDate, options?.locale));
        }
        if (startDate) {
            return text[options?.locale ?? "en-US"].liveMessage.startDateSet(formatFullDate(startDate, options?.locale));
        }
        return text[options?.locale ?? "en-US"].liveMessage.chooseStartDate;
    }, [startDate, endDate, hoveredDate, options?.locale]);

    return {
        weekdayLabels,
        weeks,
        monthLabel,
        moveMonth,
        selectDate,
        startDate,
        endDate,
        hoveredDate,
        setHoveredDate,
        liveMessage,
    } as const;
};

const buildCalendar = (
    pivot: Date,
    params: {
        startDate: Date | null;
        endDate: Date | null;
        hoveredDate: Date | null;
        today: Date;
    },
    weekStartsOn: WeekdayIndex,
): Week[] => {
    const { startDate, endDate, hoveredDate, today } = params;
    const normalizedToday = stripTime(today);
    const firstOfMonth = new Date(pivot.getFullYear(), pivot.getMonth(), 1);
    const offset = mod(firstOfMonth.getDay() - weekStartsOn, 7);
    const gridStart = new Date(firstOfMonth);
    gridStart.setDate(firstOfMonth.getDate() - offset);

    const weeks: Week[] = [];
    const cursor = new Date(gridStart);

    // Build a fixed 6-week grid to avoid layout shift.
    for (let weekIndex = 0; weekIndex < 6; weekIndex++) {
        const week: DayDescriptor[] = [];
        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            const date = new Date(cursor);
            const iso = date.toISOString().split("T")[0];
            const normalized = stripTime(date);
            const selectionEdge = resolveSelectionEdges(normalized, startDate, endDate, hoveredDate);
            const isDisabled = normalized < normalizedToday;

            week.push({
                date: normalized,
                iso,
                label: String(normalized.getDate()),
                ariaLabel: formatFullDate(normalized),
                isCurrentMonth: normalized.getMonth() === pivot.getMonth(),
                isToday: normalized.getTime() === stripTime(today).getTime(),
                isSelectedStart: selectionEdge.isStart,
                isSelectedEnd: selectionEdge.isEnd,
                isInRange: selectionEdge.isInRange,
                isDisabled,
            });

            cursor.setDate(cursor.getDate() + 1);
        }
        weeks.push(week);
    }

    return weeks;
};

const resolveSelectionEdges = (
    date: Date,
    startDate: Date | null,
    endDate: Date | null,
    hoveredDate: Date | null,
): { isStart: boolean; isEnd: boolean; isInRange: boolean } => {
    const rangeEnd = endDate ?? (hoveredDate && startDate ? hoveredDate : null);
    const isStart = startDate ? date.getTime() === startDate.getTime() : false;
    const isEnd = rangeEnd ? date.getTime() === stripTime(rangeEnd).getTime() : false;
    const inRange = startDate && rangeEnd ? isBetween(date, startDate, rangeEnd) : false;

    return { isStart, isEnd, isInRange: inRange };
};

const stripTime = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isBetween = (target: Date, start: Date, end: Date) => {
    const startMs = stripTime(start).getTime();
    const endMs = stripTime(end).getTime();
    const [min, max] = startMs <= endMs ? [startMs, endMs] : [endMs, startMs];
    const targetMs = stripTime(target).getTime();
    return targetMs >= min && targetMs <= max;
};

const diffInDays = (start: Date, end: Date) => {
    const ms = stripTime(end).getTime() - stripTime(start).getTime();
    return Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24)));
};

const formatFullDate = (date: Date, locale: "en-US" | "fr-FR" = "en-US") => {
    return date.toLocaleDateString(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
};

const rotateWeekdays = (weekStartsOn: WeekdayIndex, locale: "en-US" | "fr-FR" = "en-US") => {
    if (locale === "fr-FR") {
        return [...FRENCH_WEEKDAY_LABELS.slice(weekStartsOn), ...FRENCH_WEEKDAY_LABELS.slice(0, weekStartsOn)];
    }
    return [...BASE_WEEKDAY_LABELS.slice(weekStartsOn), ...BASE_WEEKDAY_LABELS.slice(0, weekStartsOn)];
};

const normalizeWeekIndex = (value: number): WeekdayIndex => {
    const normalized = mod(Math.trunc(value), 7) as WeekdayIndex;
    return normalized;
};

const mod = (n: number, divisor: number) => ((n % divisor) + divisor) % divisor;
