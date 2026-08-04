import "../styles/LoadingMessage.css";

function LoadingMessage() {
  return (
    <div className="loading_message">
      <p>Loading</p>
      <div className="loading_spinner">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="bar"
            style={{ animationDelay: `${index * 0.15}s` }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default LoadingMessage;
