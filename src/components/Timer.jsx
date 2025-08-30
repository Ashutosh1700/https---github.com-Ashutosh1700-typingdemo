import React, { useState, useEffect, useRef } from 'react'
import { Clock } from 'lucide-react';
import { StatCard } from './StatCard';

export const Timer = ({ isActive, startTime, onTimeUpdate }) => {
    const [timeElapsed, setTimeElapsed] = useState(0);
    const timerRef = useRef(null);

    useEffect(() => {
        if (isActive && startTime) {
            timerRef.current = setInterval(() => {
                const now = Date.now();
                const elapsed = (now - startTime) / 1000;
                setTimeElapsed(elapsed);
                onTimeUpdate(elapsed);
            }, 100);
        } else {
            clearInterval(timerRef.current);
        }

        return () => clearInterval(timerRef.current);
    }, [isActive, startTime, onTimeUpdate]);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    return (
        <StatCard
            icon={Clock}
            label="Time"
            value={formatTime(timeElapsed)}
            color="blue"
            gradient={true}
        />
    );
};
