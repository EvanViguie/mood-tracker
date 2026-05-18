// Calcule la moyenne des scores d'humeur (1 à 5)

export function calculateMoodAverage(scores: number[]): number {
    if (scores.length === 0) return 0
    const sum = scores.reduce((acc, score) => acc + score, 0)
    return Math.round((sum / scores.length) * 10) / 10
}

// Retourne un label selon le score moyen
export function getMoodLabel(average: number): string {
    if (average === 0) return 'Aucune donnee'
    if (average < 2) return 'Difficile'
    if (average < 3) return 'Moyen'
    if (average < 4) return 'Bien'
    return 'Excellent'
}

// Verifie si la streak est active (entree dans les 24 dernieres heures)
export function isStreakActive(lastEntryDate: Date): boolean {
    const now = new Date()
    const diffMs = now.getTime() - lastEntryDate.getTime()
    const diffHours = diffMs / (1000 * 60 * 60)
    return diffHours < 24
}
