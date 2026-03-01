"use client";

import { text } from "@/app/i18n/wording";
import clsx from "clsx";
import { useId } from "react";
import { useRangePicker, type WeekdayIndex } from "../hooks/useRangePicker";

type RangePickerPrimitiveProps = {
    label?: string;
    weekStartsOn?: WeekdayIndex;
    locale?: "en-US" | "fr-FR";
};

export const RangePickerPrimitive = ({ label = "Choisissez une plage de dates", weekStartsOn = 1, locale = "fr-FR" }: RangePickerPrimitiveProps) => {
    const {
        weekdayLabels,
        weeks,
        monthLabel,
        moveMonth,
        selectDate,
        setHoveredDate,
        startDate,
        endDate,
        liveMessage,
    } = useRangePicker({ weekStartsOn, locale });

    const headingId = useId();
    const descriptionId = useId();

    const selectionSummary = startDate
        ? endDate
            ? `${formatDisplayDate(startDate, locale)} → ${formatDisplayDate(endDate, locale)}`
            : `${formatDisplayDate(startDate, locale)} → …`
        : text[locale].selectionSummary.none;

    return (
        <section
            className="w-full rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-slate-50 shadow-[0_30px_120px_rgba(15,23,42,0.45)] backdrop-blur"
            aria-labelledby={headingId}
            aria-describedby={descriptionId}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p id={descriptionId} className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        {label}
                    </p>
                    <h2 id={headingId} className="mt-2 text-3xl font-semibold text-white capitalize">
                        {monthLabel}
                    </h2>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => moveMonth(-1)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-900/50 text-lg text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                        aria-label={text[locale].previousMonth}
                    >
                        ←
                    </button>
                    <button
                        type="button"
                        onClick={() => moveMonth(1)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-900/50 text-lg text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                        aria-label={text[locale].nextMonth}
                    >
                        →
                    </button>
                </div>
            </div>

            <div className="mt-6">
                <div className="grid grid-cols-7 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {weekdayLabels.map((weekday) => (
                        <span key={weekday.long} aria-hidden>
                            {weekday.short}
                        </span>
                    ))}
                </div>
                <div className="mt-2 space-y-1" role="grid" aria-labelledby={headingId}>
                    {weeks.map((week, weekIndex) => (
                        <div key={`week-${weekIndex}`} className="grid grid-cols-7 gap-1" role="row">
                            {week.map((day) => {
                                const isSelected = day.isSelectedStart || day.isSelectedEnd;
                                const highlight = day.isInRange && !isSelected;

                                return (
                                    <button
                                        key={day.iso}
                                        type="button"
                                        role="gridcell"
                                        aria-selected={isSelected}
                                        aria-label={day.ariaLabel}
                                        aria-current={day.isToday ? "date" : undefined}
                                        aria-disabled={day.isDisabled || undefined}
                                        disabled={day.isDisabled}
                                        onClick={() => {
                                            if (day.isDisabled) {
                                                return;
                                            }
                                            selectDate(day.date);
                                        }}
                                        onMouseEnter={() => {
                                            if (day.isDisabled) {
                                                return;
                                            }
                                            setHoveredDate(day.date);
                                        }}
                                        onMouseLeave={() => setHoveredDate(null)}
                                        className={clsx(
                                            "relative flex size-12 items-center justify-center rounded-full text-sm font-medium transition",
                                            day.isCurrentMonth ? "text-white" : "text-slate-500",
                                            {
                                                "bg-sky-500 text-sky-950": isSelected,
                                                "bg-sky-500/10 text-white": highlight,
                                            },
                                            day.isToday && "ring-1 ring-slate-50/30",
                                            day.isDisabled
                                                ? "cursor-not-allowed opacity-30"
                                                : "cursor-pointer hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400",
                                        )}
                                    >
                                        {day.label}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{text[locale].selectionSummary.label}</p>
                <p className="text-lg font-semibold text-white">{selectionSummary}</p>
                <p role="status" aria-live="polite" className="text-sm text-slate-300 sr-only">
                    {liveMessage}
                </p>
            </div>
        </section>
    );
}

const formatDisplayDate = (date: Date, locale: "en-US" | "fr-FR" = "en-US") => {
    return date.toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        weekday: "short",
        year: "numeric",
    });
}
