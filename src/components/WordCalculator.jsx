import React, { useState, useEffect } from 'react'
import { StatCard } from './StatCard';
import { Zap } from 'lucide-react';



export const WPMCalculator = ({ userInput, timeElapsed, isCompleted, startTime }) => {
    const [wpm, setWpm] = useState(0);

    useEffect(() => {
        if (timeElapsed > 0 && userInput.length > 0) {
            const wordsTyped = userInput.trim().split(' ').filter(word => word.length > 0).length;
            const minutes = timeElapsed / 60;
            let currentWpm = Math.round(wordsTyped / minutes);

            // Final calculation when completed
            if (isCompleted && startTime) {
                const totalTime = (Date.now() - startTime) / 1000 / 60;
                currentWpm = Math.round(wordsTyped / totalTime);
            }

            setWpm(currentWpm);
        }
    }, [userInput, timeElapsed, isCompleted, startTime]);

    return (
        <StatCard
            icon={Zap}
            label="Words/Min"
            value={wpm}
            color="green"
            gradient={true}
        />
    );
};