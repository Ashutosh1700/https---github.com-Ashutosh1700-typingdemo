export const TextManager = () => {
    const sampleTexts = [
        "Technology has revolutionized the way we communicate, work, and live. From smartphones to artificial intelligence, innovation continues to shape our future.",
        "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once.",
        "Practice makes perfect. The more you type, the faster and more accurate you become. Consistency is key to improving your typing skills.",
        "In a world where digital communication dominates, typing skills have become essential. Whether for work, school, or personal use, efficient typing saves time.",
        "Coding requires not just logical thinking but also fast and accurate typing. Developers spend countless hours writing code, making typing speed crucial.",
        "React components promote reusability and maintainability in modern web development. Each component should have a single responsibility and clear interface.",
        "The art of programming lies not just in solving problems, but in writing clean, readable, and maintainable code that others can understand."
    ];

    const getRandomText = () => {
        const randomIndex = Math.floor(Math.random() * sampleTexts.length);
        return sampleTexts[randomIndex];
    };

    return {
        getRandomText,
        sampleTexts
    };
};