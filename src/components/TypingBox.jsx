

export const TypingInput = ({ userInput, onInputChange, isCompleted, inputRef }) => {
    return (
        <div className="mb-6">
            <textarea
                ref={inputRef}
                value={userInput}
                onChange={onInputChange}
                disabled={isCompleted}
                placeholder={isCompleted ? "Test completed!" : "Start typing here..."}
                className={`w-full p-4 border-2 rounded-lg text-lg font-mono resize-none transition-all ${isCompleted
                    ? 'bg-green-50 border-green-300'
                    : 'border-gray-300 focus:border-blue-500 hover:border-gray-400'
                    } focus:outline-none focus:ring-2 focus:ring-blue-200`}
                rows="4"
                autoFocus
            />
        </div>
    );
};