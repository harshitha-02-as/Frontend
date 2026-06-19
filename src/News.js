import { useEffect, useState } from "react";

function News() {
  const defaultNews = [
    {
      id: 1,
      name: "Virat Kohli injury update: Will he play ODI series against England?",
      imageurl:
        "https://media.crictracker.com/web/large/media/attachments/1780405156554_Untitled-design---2026-06-02T182906.webp",
      information:
        "Indian cricket fans can breathe a sigh of relief as Virat Kohli’s recovery from a hamstring injury appears to be progressing well ahead of the upcoming ODI series against England. The star batter, who missed the ongoing three-match ODI series against Afghanistan, is expected to return to full fitness in time for India’s tour of England next month.",
    },

    {
      id: 2,
      name: "Fauzi update",
      imageurl:
        "https://static.toiimg.com/thumb/msid-131733083,imgsize-200178,width-400,height-225,resizemode-4/fauzi-update-prabhas-starrer-period-war-drama-targets-december-2026-release-report.jpg",
      information:
        "Prabhas’ upcoming film Fauzi is progressing steadily and has become one of the most anticipated projects in Tollywood. The period action drama, directed by Hanu Raghavapudi, is currently moving ahead with its production plans. According to industry reports, Prabhas is presently busy shooting for his much-awaited film Spirit. Once he completes the current schedule, he is expected to join the sets of Fauzi and continue work on the project.",
    },

    {
      id: 3,
      name: "Kerala weather latest update: Heavy rain and thunderstorm alert issued, yellow alert in 7 districts",
      imageurl:
        "https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA243cWJ.img?w=768&h=432&m=6",
      information:
        "The southwest monsoon is showing renewed strength across Kerala, prompting the India Meteorological Department (IMD) to issue fresh rainfall warnings. According to the latest forecast, isolated places across the state could experience heavy rain accompanied by thunderstorms and lightning over the next few days.",
    },
  ];

  const [news, setNews] = useState(defaultNews);

  useEffect(() => {
    fetch("https://backend-production-26b2.up.railway.app/news")
      .then((res) => res.json())
      .then((data) => {
        setNews([...defaultNews, ...data]);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1>Latest News</h1>

      {news.map((item, index) => (
        <div
          key={item._id || item.id || index}
          style={{
            maxWidth: "900px",
            margin: "30px auto",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{item.name}</h3>

          <img
            src={item.imageurl}
            alt={item.name}
            style={{
              width: "400px",
              maxWidth: "100%",
              display: "block",
              margin: "20px auto",
              borderRadius: "10px",
            }}
          />

          <p
            style={{
              textAlign: "center",
              lineHeight: "1.8",
              fontSize: "16px",
              padding: "0 10px",
            }}
          >
            {item.information}
          </p>
        </div>
      ))}
    </div>
  );
}

export default News;