import "./QuickStats.css";

function QuickStats() {

    const stats = [
        {
            title: "Songs",
            value: "250+",
            icon: "🎵"
        },
        {
            title: "Playlists",
            value: "18",
            icon: "📂"
        },
        {
            title: "Artists",
            value: "120",
            icon: "🎤"
        },
        {
            title: "Hours Played",
            value: "480",
            icon: "🎧"
        }
    ];

    return (

        <section className="stats">

            {stats.map((item,index)=>(

                <div className="stat-card" key={index}>

                    <div className="stat-icon">
                        {item.icon}
                    </div>

                    <h2>{item.value}</h2>

                    <p>{item.title}</p>

                </div>

            ))}

        </section>

    );

}

export default QuickStats;