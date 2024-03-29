export const capitalizeWord = (word: string): string => {
    return word[0].toUpperCase() + word.substring(1).toLowerCase()
}