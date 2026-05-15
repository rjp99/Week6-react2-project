import { useState } from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import { FaPaperPlane } from 'react-icons/fa';
import './AnswerForm.css';

const AnswerForm = () => {
  const [answerText, setAnswerText] = useState('');

  const handleSubmitAnswer = (e) => {
    e.preventDefault();
    if (!answerText.trim()) {
      alert('Answer cannot be empty!');
      return;
    }
    alert('Answer submitted!');
    setAnswerText('');
  };

  return (
    <Card className="aform-card mt-4 mb-4">
      <Card.Body className="p-3 p-sm-4">
        <h5 className="aform-title mb-3 mb-sm-4">Your Answer</h5>
        <Form onSubmit={handleSubmitAnswer}>
          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              placeholder="Write your answer here..."
              rows={8}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              className="aform-textarea"
            />
          </Form.Group>
          <div className="d-flex justify-content-end">
            <Button type="submit" size="lg" className="aform-btn">
              <FaPaperPlane className="me-2" />
              Post Answer
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AnswerForm;