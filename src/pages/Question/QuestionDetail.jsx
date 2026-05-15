import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';

import QuestionContent from '../../components/Question/QuestionContent.jsx';
import AnswerList from '../../components/Answer/AnswerList.jsx';
import AnswerForm from '../../components/Answer/AnswerForm.jsx';
import { questions as questions_data } from '../../../data/questions.js';
import './QuestionDetail.css';

const QuestionDetail = ({ id }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Would need to make an API call to fetch the question by ID.
    // For now loading data from file.
    const question = questions_data.find(q => q._id === id);
    setCurrentQuestion(question);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <Container className="qd-loading-container">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!currentQuestion) {
    return (
      <Container className="qd-loading-container">
        <p>Question not found.</p>
      </Container>
    );
  }

  return (
    <Container className="qd-container">
      <Row className="justify-content-center">
        <Col xs={12} sm={11} md={11} lg={10} xl={8}>
          <QuestionContent
            question={currentQuestion}
          />
          
          <AnswerList
            answers={currentQuestion.answers}
          />
          
          <AnswerForm />
        </Col>
      </Row>
    </Container>
  );
};

export default QuestionDetail;