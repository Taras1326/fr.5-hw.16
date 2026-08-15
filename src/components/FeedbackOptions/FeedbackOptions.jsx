function FeedbackOptions({ options, onLeaveFeedback }) {
    return (
      <div className="feedback-options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onLeaveFeedback(option)}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        ))}
      </div>
    );
  }
  
  export default FeedbackOptions;