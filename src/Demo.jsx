import React from 'react';

function Demo(props) {
    const cities = [
        "Darjeeling", "Dehradun", "Delhi NCR", "Dharamshala", "Gangtok", "Goa",
        "Gorakhpur", "Guntur", "Guwahati", "Gwalior", "Haridwar",
        "Hyderabad", "Indore", "Jabalpur", "Jaipur", "Jalandhar", "Jammu",
        "Jamnagar", "Jamshedpur", "Jhansi", "Jodhpur", "Junagadh", "Junagadh",
        "Kanpur", "Khajuraho", "Kharagpur", "kharagpur", "kochi", "kolhapur",
        "kolkatta", "kotha", "lakhnow", "ludiana", "madurai", "manali",
        "manglore", "manipal", "meerut", "mumbai", "mussoorie", "mysore",
        "nagpur", "nainital", "nashik", "neemrana", "Ooty", "palakkad",
        "patiala", "patna", "paducherre", "pune", "pushkar", "raipur",
        "rajkot", "ranchi", "rushikesh", "saleem", "shimla", "siliguri",
        "shrinagar", "surat", "trissur", "trichy", "tirupati", "trivandrum",
        "udaipur", "vadoodra", "varanasi", "vellore", "vijaywada", "visakhapatnam"

    ];

    return (
        <div>
            {/* Hero Section */}
            <section
                className="relative bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1600&q=80')] bg-gray-500 bg-blend-multiply">
                <div className="px-4 mx-auto max-w-screen-xl text-center py-32 lg:py-56">
                    <h1 className="mb-6 text-5xl font-extrabold tracking-tight leading-none text-white md:text-6xl lg:text-7xl">
                        Zomato
                    </h1>
                    <p className="mb-8 text-xl font-medium text-gray-200 lg:text-2xl sm:px-16 lg:px-48">
                        Find the best restaurants, cafés and bars in India
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <div className="text-center mt-10">
                <h2 className="text-2xl lg:text-3xl font-semibold">
                    Popular locations in <span className="inline-flex items-center">🇮🇳 India</span>
                </h2>
                <p className="mt-4 text-lg text-gray-700 sm:px-10 lg:px-56 leading-relaxed">
                    From swanky upscale restaurants to the cosiest hidden gems serving the most incredible food,
                    Zomato covers it all. Explore menus, and millions of restaurant photos and reviews from users
                    just like you, to find your next great meal.
                </p>
            </div>

            {/* Grid Section */}
            <div className="max-w-screen-xl mx-auto mt-10 px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {cities.map((city, index) => (
                        <div
                            key={index}
                            className="p-6 border rounded-xl shadow hover:shadow-lg transition cursor-pointer text-center"
                        >
                            <h3 className="text-lg font-medium">{city} Restaurants</h3>
                        </div>
                    ))}
                </div>
            </div>


        </div>
    );
}

export default Demo;
