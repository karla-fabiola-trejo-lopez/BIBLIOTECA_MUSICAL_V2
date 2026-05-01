import React, { Component } from "react";

class Song extends Component {
  render() {
    const { title, artist, duration } = this.props;
    return (
      <div className="song-card">
        <div className="song-info">
          <h3>{title}</h3>
          <p>
            <span className="artist-name">{artist}</span> • {duration}
          </p>
        </div>
      </div>
    );
  }
}

export default Song;
