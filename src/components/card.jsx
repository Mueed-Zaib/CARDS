import React from "react";
import { Bookmark } from "lucide-react";

const Main = (props) => {
  return (
    <div className="Main">
      <div className="top">
        <img src={props.brandLogo} alt="" />
        <button>
          Save <Bookmark size={16} />
        </button>
      </div>
      <div className="middle">
        <div className="middle1">
          <h4>{props.company}</h4>
          <p>{props.datepost}</p>
        </div>
        <div className="middle2">
          <h2>{props.post}</h2>
        </div>
        <div className="middle3">
          <button>{props.tag1}</button>
          <button>{props.tag2}</button>
        </div>
      </div>
      <div className="bottom">
        <div className="bottom1">
          <h4>{props.pay}</h4>
          <p>{props.location}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default Main;
