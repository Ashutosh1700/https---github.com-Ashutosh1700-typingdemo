

export const StatCard = ({ icon: Icon, label, value, color = "blue", gradient = false }) => {
    const colorClasses = {
        blue: gradient ? "bg-gradient-to-r from-blue-500 to-blue-600" : "bg-blue-500",
        green: gradient ? "bg-gradient-to-r from-green-500 to-green-600" : "bg-green-500",
        purple: gradient ? "bg-gradient-to-r from-purple-500 to-purple-600" : "bg-purple-500",
        red: gradient ? "bg-gradient-to-r from-red-500 to-red-600" : "bg-red-500",
        yellow: gradient ? "bg-gradient-to-r from-yellow-500 to-yellow-600" : "bg-yellow-500",
    };

    return (
        <div className={`${colorClasses[color]} text-white p-4 rounded-lg text-center shadow-md`}>
            <div className="flex items-center justify-center mb-2">
                <Icon className="w-6 h-6 mr-2" />
                <span className="text-sm font-semibold">{label}</span>
            </div>
            <div className="text-2xl font-bold">{value}</div>
        </div>
    );
};