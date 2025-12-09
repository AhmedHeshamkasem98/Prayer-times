import React from "react";

export default function Player({ name, time }) {
  return (
    <div className="player">
      <p className="name_player">{name}</p>
      <p className="time_player">{time}</p>
    </div>
  );
}
