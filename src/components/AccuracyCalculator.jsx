import { AlertTriangle, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { StatCard } from "./StatCard";

export const AccuracyCalculator = ({ userInput, currentText }) => {
    const [accuracy, setAccuracy] = useState(100);
    const [errors, setErrors] = useState(0);

    useEffect(() => {
        if (userInput.length > 0) {
            let correctChars = 0;
            let errorCount = 0;

            for (let i = 0; i < userInput.length; i++) {
                if (i < currentText.length && userInput[i] === currentText[i]) {
                    correctChars++;
                } else {
                    errorCount++;
                }
            }

            const accuracyPercentage = (correctChars / userInput.length) * 100;
            setAccuracy(Math.round(accuracyPercentage));
            setErrors(errorCount);
        } else {
            setAccuracy(100);
            setErrors(0);
        }
    }, [userInput, currentText]);

    return (
        <>
            <StatCard
                icon={Target}
                label="Accuracy"
                value={`${accuracy}%`}
                color="purple"
                gradient={true}
            />
            <StatCard
                icon={AlertTriangle}
                label="Errors"
                value={errors}
                color="red"
                gradient={true}
            />
        </>
    );
};