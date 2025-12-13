import React from 'react';

const FeedbackListing = () => {
  // Dummy data for feedback
  const feedbackList = [
    { id: 1, user: 'John Doe', date: '2025-11-20', subject: 'Website Navigation', message: 'The navigation could be more intuitive, especially for new users.' },
    { id: 2, user: 'Jane Smith', date: '2025-11-21', subject: 'Appointment Booking', message: 'I had trouble booking an appointment with my preferred doctor. The calendar was not clear.' },
    { id: 3, user: 'Admin User', date: '2025-11-22', subject: 'Feature Request: Dark Mode', message: 'Please consider adding a dark mode option for better accessibility and user experience.' },
    { id: 4, user: 'Peter Jones', date: '2025-11-23', subject: 'Doctor Profile Update', message: 'My doctor\'s profile information is outdated. How can I request an update?' },
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Feedback Listing</h2>

      {feedbackList.length > 0 ? (
        <div className="list-group">
          {feedbackList.map(feedback => (
            <div className="list-group-item list-group-item-action flex-column align-items-start" key={feedback.id}>
              <div className="d-flex w-100 justify-content-between">
                <h5 className="mb-1">{feedback.subject}</h5>
                <small className="text-muted">{feedback.date}</small>
              </div>
              <p className="mb-1">From: {feedback.user}</p>
              <p className="mb-1">{feedback.message}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No feedback received yet.
        </div>
      )}
    </div>
  );
};

export default FeedbackListing;
