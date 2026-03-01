export const text = {
    'en-US': {
        label: "Pick a date range",
        previousMonth: "Go to previous month",
        nextMonth: "Go to next month",
        selectionSummary: {
            none: "Nothing selected yet",
            label: "Current selection",
        },
        start: "Start",
        end: "End",
        liveMessage: {
            rangeSelected: (start: string, end: string, nights: number) =>
                `Range selected from ${start} to ${end} (${nights} nights).`,
            selectingRange: (nights: number, end: string) =>
                `Selecting range: ${nights} night stay ending ${end}.`,
            startDateSet: (start: string) => `Start date set to ${start}. Choose an end date.`,
            chooseStartDate: "Choose a start date.",
        },

    },
    'fr-FR': {
        label: "Choisissez une plage de dates",
        previousMonth: "Mois précédent",
        nextMonth: "Mois suivant",
        selectionSummary: {
            none: "Aucune sélection pour le moment",
            label: "Sélection actuelle",
        },
        start: "Début",
        end: "Fin",
        liveMessage: {
            rangeSelected: (start: string, end: string, nights: number) =>
                `Plage sélectionnée du ${start} au ${end} (${nights} nuits).`,
            selectingRange: (nights: number, end: string) =>
                `Sélection de la plage : séjour de ${nights} nuits se terminant le ${end}.`,
            startDateSet: (start: string) => `Date de début définie au ${start}. Choisissez une date de fin.`,
            chooseStartDate: "Choisissez une date de début.",
        },
    },
};