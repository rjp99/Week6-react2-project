import { Card, Row, Col } from 'react-bootstrap';
import { FaUser, FaClock } from 'react-icons/fa';
import VoteButtons from '../Shared/VoteButtons.jsx';
import './AnswerList.css';

const AnswerList = ({ answers }) => {

  return (
    <Card className="alist-card">
      <Card.Body className="p-3">
        <h4 className="alist-title mb-3">
          {answers?.length || 0} {answers?.length === 1 ? 'Answer' : 'Answers'}
        </h4>
        {answers && answers.length > 0 ? (
          answers.map((answer, index) => (
            <Card
              key={answer._id}
              className={`mb-1 alist-answer-card ${index % 2 === 0 ? 'alist-answer-card-even' : 'alist-answer-card-odd'}`}
            >
              <Card.Body className="p-2">
                <Row>
                  {/* Voting Controls */}
                  <Col xs="auto" className="d-flex flex-column align-items-center pe-3">
                    <VoteButtons
                      voteCount={answer.voteCount || 0}
                      onUpvote={() => alert('Upvoted!')}
                      onDownvote={() => alert('Downvoted!')}
                      variant="outline"
                      size="sm"
                    />
                  </Col>

                  {/* Answer Content */}
                  <Col>
                    <div className="alist-content mb-2">{answer.answerText}</div>
                    <div className="alist-meta mt-2 d-flex align-items-center gap-2">
                      <FaUser className="alist-meta-icon" />
                      <span>Answered by </span>
                      <strong className="alist-author">{answer.author?.name}</strong>
                      {answer.createdAt && (
                        <>
                          <span className="mx-2">•</span>
                          <FaClock className="alist-meta-icon" />
                          <span>
                            {new Date(answer.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </>
                      )}
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))
        ) : (
          <div className="text-center py-4">
            <p className="alist-no-answers mb-0">No answers yet. Be the first to answer!</p>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default AnswerList;