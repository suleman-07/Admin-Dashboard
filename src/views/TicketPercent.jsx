import React, { useState } from 'react'

const TicketPercent = () => {

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        code: "",
        discountType: "percent",
        discountValue: "",
        expiryDate: "",
        usageLimit: "",
        minOrderAmount: "",
        isActive: true,
    });


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await fetch("http://localhost:3000/api/add-ticket-percent", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...formData,
                    discountValue: Number(formData.discountValue),
                    usageLimit: formData.usageLimit
                        ? Number(formData.usageLimit)
                        : null,
                    minOrderAmount: formData.minOrderAmount
                        ? Number(formData.minOrderAmount)
                        : 0,
                }),
            });
            console.log("Response status:", response.status);


            const data = await response.json();
            console.log("Response data:", data);

            if (!response.ok) {
                throw new Error(data.message || "Failed to create coupon");
            }

            alert("✅ Coupon created successfully!");

            // ✅ Reset form
            setFormData({
                code: "",
                discountType: "percent",
                discountValue: "",
                expiryDate: "",
                usageLimit: "",
                minOrderAmount: "",
                isActive: true,
            });

        } catch (error) {
            console.error("Coupon Error:", error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="max-w-lg mx-auto bg-white dark:bg-gray-900 shadow-md rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                Create Coupon
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Coupon Code */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Coupon Code
                    </label>
                    <input
                        type="text"
                        name="code"
                        placeholder="Example: SAVE20"
                        value={formData.code}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        required
                    />
                </div>

                {/* Discount Type */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Discount Type
                    </label>
                    <select
                        name="discountType"
                        value={formData.discountType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    >
                        <option value="percent">Percent (%)</option>
                        <option value="fixed">Fixed Amount</option>
                    </select>
                </div>

                {/* Discount Value */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Discount Value
                    </label>
                    <input
                        type="number"
                        name="discountValue"
                        min="1"
                        placeholder="Enter discount"
                        value={formData.discountValue}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        required
                    />
                </div>

                {/* Expiry Date */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Expiry Date
                    </label>
                    <input
                        type="date"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />
                </div>

                {/* Usage Limit */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Usage Limit
                    </label>
                    <input
                        type="number"
                        name="usageLimit"
                        placeholder="Leave empty for unlimited"
                        value={formData.usageLimit}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />
                </div>

                {/* Min Order Amount */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Minimum Order Amount
                    </label>
                    <input
                        type="number"
                        name="minOrderAmount"
                        placeholder="Example: 50"
                        value={formData.minOrderAmount}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none 
      dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />
                </div>

                {/* Active Toggle */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                        className="w-4 h-4"
                    />
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Active Coupon
                    </label>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2 rounded-lg text-white font-medium transition 
    ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                    {loading ? "Creating Coupon..." : "Create Coupon"}
                </button>

            </form>


        </div>
    )
}

export default TicketPercent;
