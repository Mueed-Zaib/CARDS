// import React from "react";
import Main from "./components/card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP._YRByM7l5SCayIje5TRfuwHaHj?pid=Api&h=220&P=0",
      companyName: "Google",
      datePosted: "2 days ago",
      post: "Frontend Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "$28/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://tse4.mm.bing.net/th/id/OIP._0oYmb8WFeJw4QI4z_gh9gHaHa?pid=Api&h=220&P=0",
      companyName: "Microsoft",
      datePosted: "5 days ago",
      post: "Backend Developer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "$45/hr",
      location: "Islamabad, Pakistan",
    },
    {
      brandLogo:
        "https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?pid=Api&h=220&P=0",
      companyName: "Amazon",
      datePosted: "1 day ago",
      post: "UI/UX Designer",
      tag1: "Part-Time",
      tag2: "Mid Level",
      pay: "$22/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP.RgxiLMdnxNBA5Q17hnJ2xAHaEK?pid=Api&h=220&P=0",
      companyName: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "$30/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP.ps-x7QgHOn1u9YLdL_Q9TAHaHa?pid=Api&h=220&P=0",
      companyName: "Netflix",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "$50/hr",
      location: "Rawalpindi, Pakistan",
    },
    {
      brandLogo:
        "https://tse1.mm.bing.net/th/id/OIP.QVqHvu_TCq0yDEOCfa_WXgHaHa?pid=Api&h=220&P=0",
      companyName: "Spotify",
      datePosted: "4 days ago",
      post: "App Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$35/hr",
      location: "Faisalabad, Pakistan",
    },
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP.YexzpbZifHqZnfOOFBOHkgHaEK?pid=Api&h=220&P=0",
      companyName: "Apple",
      datePosted: "7 days ago",
      post: "iOS Developer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "$55/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP.m1ar389tpEOAFN1NTurqvwHaHa?pid=Api&h=220&P=0",
      companyName: "Tesla",
      datePosted: "10 days ago",
      post: "Data Analyst",
      tag1: "Internship",
      tag2: "Entry Level",
      pay: "$18/hr",
      location: "Peshawar, Pakistan",
    },
  ];
  return (
    <div className="main">
      {jobOpenings.map(function (elem) {
        return (
          <Main
            company={elem.companyName}
            brandLogo={elem.brandLogo}
            datepost={elem.datePosted}
            post={elem.post}
            tag1={elem.tag1}
            tag2={elem.tag2}
            pay={elem.pay}
            location={elem.location}
          />
        );
      })}
    </div>
  );
};

export default App;
