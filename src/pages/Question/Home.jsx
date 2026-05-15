import { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaPlus } from 'react-icons/fa';

import QuestionList from '../../components/Question/QuestionList.jsx';
import { questions as questions_data } from '../../../data/questions.js';
import './Home.css';

const Home = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Would need to make an API call to fetch questions.
    // For now loading data from file.
    setQuestions(questions_data);
    setLoading(false);
  }, []);

  const handleAskQuestion = () => {
    alert('Ask Question clicked');
  };

  return (
    <Container className="py-3 px-2 py-sm-4 px-sm-3 home-container">
      <Row className="justify-content-center">
          <Col xs={12} sm={11} md={11} lg={11} xl={10} className="home-col">
          {/* Header Section */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 gap-2">
            <div>
              <h2 className="mb-1 home-title">
                All Questions
              </h2>
              <p className="mb-0 home-subtitle">{questions.length} questions</p>
            </div>
            <Button 
              variant="primary" 
              onClick={handleAskQuestion}
              className="d-flex align-items-center gap-2 home-ask-btn"
            >
              <FaPlus size={14} /> <span className="d-none d-sm-inline">Ask Question</span><span className="d-sm-none">Ask</span>
            </Button>
          </div>

          <QuestionList questions={questions} loading={loading} />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;