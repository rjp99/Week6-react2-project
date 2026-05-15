import { Spinner } from 'react-bootstrap';
import QuestionCard from './QuestionCard.jsx';
import './QuestionList.css';

const QuestionList = ({ questions, loading }) => {
  if (loading) {
    return (
      <div className="qlist-loading">
        <Spinner animation="border" className="qlist-spinner" />
        <p className="mt-3 text-muted">Loading questions...</p>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="qlist-empty text-center py-5">
        <h4 className="text-muted">No questions found</h4>
        <p className="text-muted">Be the first to ask!</p>
      </div>
    );
  }

  return (
    <div className="questions-container">
      {questions.map((question) => (
        <QuestionCard key={question._id} question={question} />
      ))}
    </div>
  );
};

export default QuestionList;
