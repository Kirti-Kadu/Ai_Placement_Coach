import React, { useState } from "react";
import { getConfig } from "../utils/config";

import {
  Box,
  Button,
  Heading,
  Text,
  Select,
  Textarea,
  Flex,
  Badge,
  Spinner,
  VStack,
  Progress,
  SimpleGrid,
} from "@chakra-ui/react";

import axios from "axios";

const InterviewCoach = () => {
  const [role, setRole] = useState("Frontend Developer");
  const [scores, setScores] = useState([]);
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState(5);

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);

  const [feedback, setFeedback] = useState(null);

  const [interviewFinished, setInterviewFinished] = useState(false);

  const [interviewHistory, setInterviewHistory] = useState(() => {
  const savedHistory = localStorage.getItem("interviewHistory");

  return savedHistory ? JSON.parse(savedHistory) : [];
});

  const generateInterview = async () => {
    console.log("1. Generate Interview clicked");
    try {
      setLoading(true);
      setQuestions([]);
      setFeedback(null);
      setCurrentIndex(0);
      setScores([]);
      setInterviewFinished(false);


      console.log("2. Sending request to backend...");

      const res = await axios.post(
        "http://localhost:3008/api/interview/generate",
        {
          role,
          difficulty,
          count,
        },
      );

      console.log("3. Backend response:", res.data);

      setQuestions(res.data.questions || []);
    } catch (error) {
      console.log(error);
      alert("Failed to generate interview");
    } finally {
      setLoading(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!answer.trim()) {
      alert("Please enter your answer");
      return;
    }

    try {
      setEvaluating(true);

      console.log("Sending answer for evaluation...");

      const res = await axios.post(
        "http://localhost:3008/api/interview/evaluate",
        {
          question: questions[currentIndex].question,
          answer,
        },
      );

      console.log("Evaluation response:", res.data);

      setFeedback(res.data);

      setScores((prev) => [
  ...prev,
  {
    question: questions[currentIndex].question,
    topic: questions[currentIndex].topic,
    score: Number(res.data.score) || 0,
  },
]);
    } catch (error) {
      console.log("Evaluation error:", error);
      console.log("Backend response:", error.response?.data);

      alert(error.response?.data?.message || "Failed to evaluate answer");
    } finally {
      setEvaluating(false);
    }
  };

  const nextQuestion = () => {
    setCurrentIndex((prev) => prev + 1);

    setAnswer("");
    setFeedback(null);
  };

  const finishInterview = () => {
  const score =
    scores.length === 0
      ? 0
      : Number(
          (
            scores.reduce((total, item) => total + item.score, 0) /
            scores.length
          ).toFixed(1)
        );

  const newInterview = {
    id: Date.now(),
    role,
    difficulty,
    questions: scores.length,
    score,
    date: new Date().toLocaleDateString("en-IN"),
  };

  const updatedHistory = [
    newInterview,
    ...interviewHistory,
  ];

  setInterviewHistory(updatedHistory);

  localStorage.setItem(
    "interviewHistory",
    JSON.stringify(updatedHistory)
  );

  setInterviewFinished(true);
};

  const finalScore =
  scores.length === 0
    ? 0
    : (
        scores.reduce((total, item) => total + item.score, 0) /
        scores.length
      ).toFixed(1);

const numericFinalScore = Number(finalScore);

const performancePercentage = numericFinalScore * 10;

const bestScore =
  scores.length > 0
    ? Math.max(...scores.map((item) => item.score))
    : 0;

const lowestScore =
  scores.length > 0
    ? Math.min(...scores.map((item) => item.score))
    : 0;

const bestQuestion =
  scores.find((item) => item.score === bestScore)?.question || "";

const weakestQuestion =
  scores.find((item) => item.score === lowestScore)?.question || "";

const performanceMessage =
  numericFinalScore >= 8
    ? "Excellent performance 🚀"
    : numericFinalScore >= 6
    ? "Good performance — keep improving 💪"
    : "Keep practicing — you can improve 📚";

const recommendation =
  numericFinalScore >= 8
    ? "Your fundamentals are strong. Focus on advanced interview questions and system design."
    : numericFinalScore >= 6
    ? "You have a good foundation. Focus on improving weak answers and explaining concepts more clearly."
    : "Focus on strengthening your fundamentals and practice answering questions regularly.";

  return (
    <Box minH="100vh" bg="gray.50" p={{ base: 5, md: 10 }}>
      <Box maxW="1000px" mx="auto">
        {/* HEADER */}

        <Box
          bgGradient="linear(to-r,#4F46E5,#6366F1)"
          color="white"
          p={10}
          borderRadius="24px"
          mb={8}
        >
          <Heading>🤖 AI Interview Coach</Heading>

          <Text mt={3} opacity={0.9}>
            Practice placement interviews and receive instant AI feedback.
          </Text>
        </Box>

        {/* SETUP */}

        {(questions || []).length === 0 && (
          <Box bg="white" p={8} borderRadius="24px" boxShadow="sm">
            <Heading size="md" mb={6}>
              Start Interview
            </Heading>

            <Flex direction="column" gap={5}>
              <Box>
                <Text mb={2} fontWeight="600">
                  Target Role
                </Text>

                <Select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="Frontend Developer">Frontend Developer</option>

                  <option value="Backend Developer">Backend Developer</option>

                  <option value="Full Stack Developer">
                    Full Stack Developer
                  </option>

                  <option value="Java Developer">Java Developer</option>

                  <option value="Software Engineer">Software Engineer</option>
                </Select>
              </Box>

              <Box>
                <Text mb={2} fontWeight="600">
                  Difficulty
                </Text>

                <Select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="Easy">Easy</option>

                  <option value="Medium">Medium</option>

                  <option value="Hard">Hard</option>
                </Select>
              </Box>

              <Box>
                <Text mb={2} fontWeight="600">
                  Number of Questions
                </Text>

                <Select
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                >
                  <option value={5}>5 Questions</option>

                  <option value={10}>10 Questions</option>

                  <option value={15}>15 Questions</option>
                </Select>
              </Box>

              <Button
                bg="#4F46E5"
                color="white"
                size="lg"
                onClick={generateInterview}
                isLoading={loading}
                loadingText="Generating..."
                _hover={{
                  bg: "#4338CA",
                  transform: "translateY(-2px)",
                }}
                transition="0.25s"
              >
                Generate AI Interview 🤖
              </Button>
            </Flex>
          </Box>
        )}

        {/* INTERVIEW */}

        {(questions || []).length > 0 &&
          currentIndex < (questions || []).length && (
            <Box bg="white" p={8} borderRadius="24px" boxShadow="sm">
              <Flex justify="space-between" mb={5}>
                <Badge colorScheme="purple" px={3} py={1}>
                  Question {currentIndex + 1}
                  {" / "}
                  {questions.length}
                </Badge>

                <Badge colorScheme="blue">
                  {questions[currentIndex].topic}
                </Badge>
              </Flex>

              <Progress
                value={((currentIndex + 1) / questions.length) * 100}
                colorScheme="purple"
                mb={8}
                borderRadius="full"
              />

              <Heading size="md">{questions[currentIndex].question}</Heading>

              <Textarea
                mt={6}
                minH="180px"
                placeholder="Type your interview answer here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />

              {!feedback && (
                <Button
                  mt={5}
                  bg="#4F46E5"
                  color="white"
                  w="full"
                  size="lg"
                  onClick={evaluateAnswer}
                  isLoading={evaluating}
                  loadingText="AI is evaluating..."
                >
                  Evaluate My Answer 🤖
                </Button>
              )}

              {/* FEEDBACK */}

              {feedback && (
                <Box mt={8}>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
                    <Box bg="green.50" p={5} borderRadius="16px">
                      <Text color="gray.500">Score</Text>

                      <Heading color="green.600">{feedback.score}/10</Heading>
                    </Box>

                    <Box bg="blue.50" p={5} borderRadius="16px">
                      <Text color="gray.500">Evaluation</Text>

                      <Heading size="sm">{feedback.correctness}</Heading>
                    </Box>
                  </SimpleGrid>

                  <Box mt={5} bg="gray.50" p={5} borderRadius="16px">
                    <Heading size="sm">AI Feedback</Heading>

                    <Text mt={3}>{feedback.feedback}</Text>
                  </Box>

                  <Box mt={5} bg="orange.50" p={5} borderRadius="16px">
                    <Heading size="sm">Missing Points</Heading>

                    {(feedback.missingPoints || []).map((point, index) => (
                      <Text key={index} mt={2}>
                        • {point}
                      </Text>
                    ))}
                  </Box>

                  <Box mt={5} bg="purple.50" p={5} borderRadius="16px">
                    <Heading size="sm">Better Answer</Heading>

                    <Text mt={3}>{feedback.betterAnswer}</Text>
                  </Box>

                  {currentIndex < (questions || []).length - 1 ? (
                    <Button
                      mt={6}
                      w="full"
                      size="lg"
                      colorScheme="purple"
                      onClick={nextQuestion}
                    >
                      Next Question →
                    </Button>
                  ) : (
                    <Button
  mt={6}
  w="full"
  size="lg"
  colorScheme="green"
  onClick={async () => {
    try {
      const finalInterviewScore =
        Number(finalScore);

      await axios.post(
  "http://localhost:3008/api/interview/save",
  {
    role,
    difficulty,
    score: finalInterviewScore,

    topicPerformance: scores.map(
      (item) => ({
        topic: item.topic,
        score: item.score,
      })
    ),
  },
  getConfig()
);

      const existingHistory =
        JSON.parse(
          localStorage.getItem(
            "interviewHistory"
          )
        ) || [];

      localStorage.setItem(
        "interviewHistory",
        JSON.stringify([
          ...existingHistory,
          {
            role,
            difficulty,
            score: finalInterviewScore,
            date: new Date().toISOString(),
          },
        ])
      );

      setInterviewFinished(true);

    } catch (error) {
      console.error(
        "Failed to save interview:",
        error
      );

      console.log(
        "Backend:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
          "Failed to save interview"
      );
    }
  }}
>
  Finish Interview 🎉
</Button>
                  )}

                  {interviewFinished && (
  <Box
    mt={8}
    bg="white"
    p={{ base: 6, md: 10 }}
    borderRadius="24px"
    boxShadow="0 10px 40px rgba(0,0,0,0.08)"
  >
    {/* HEADER */}

    <Box textAlign="center">
      <Text fontSize="4xl">🎉</Text>

      <Heading mt={2}>
        Interview Complete
      </Heading>

      <Text
        mt={3}
        color="gray.500"
        fontSize="md"
      >
        Here is your AI-powered interview performance report.
      </Text>
    </Box>

    {/* SCORE CARD */}

    <Box
      mt={8}
      bgGradient="linear(to-r, #4F46E5, #6366F1)"
      color="white"
      p={{ base: 6, md: 10 }}
      borderRadius="24px"
      textAlign="center"
    >
      <Text
        fontSize="sm"
        textTransform="uppercase"
        letterSpacing="wide"
        opacity={0.8}
      >
        Overall Performance
      </Text>

      <Heading
        fontSize={{ base: "5xl", md: "6xl" }}
        mt={2}
      >
        {finalScore}/10
      </Heading>

      <Text
        mt={2}
        fontSize="lg"
        fontWeight="600"
      >
        {performanceMessage}
      </Text>

      <Progress
        mt={6}
        value={performancePercentage}
        colorScheme="green"
        bg="whiteAlpha.300"
        borderRadius="full"
        size="sm"
      />

      <Text mt={2} fontSize="sm" opacity={0.8}>
        {performancePercentage}% overall performance
      </Text>
    </Box>

    {/* ANALYTICS CARDS */}

    <SimpleGrid
      columns={{ base: 1, md: 3 }}
      spacing={5}
      mt={8}
    >
      {/* BEST */}

      <Box
        bg="green.50"
        p={6}
        borderRadius="20px"
        border="1px solid"
        borderColor="green.100"
      >
        <Text
          fontSize="sm"
          color="green.600"
          fontWeight="600"
        >
          🏆 BEST ANSWER
        </Text>

        <Heading
          mt={2}
          color="green.600"
          fontSize="3xl"
        >
          {bestScore}/10
        </Heading>

        <Text
          mt={2}
          fontSize="sm"
          color="gray.600"
          noOfLines={2}
        >
          {bestQuestion}
        </Text>
      </Box>

      {/* WEAK */}

      <Box
        bg="red.50"
        p={6}
        borderRadius="20px"
        border="1px solid"
        borderColor="red.100"
      >
        <Text
          fontSize="sm"
          color="red.600"
          fontWeight="600"
        >
          ⚠️ NEEDS IMPROVEMENT
        </Text>

        <Heading
          mt={2}
          color="red.600"
          fontSize="3xl"
        >
          {lowestScore}/10
        </Heading>

        <Text
          mt={2}
          fontSize="sm"
          color="gray.600"
          noOfLines={2}
        >
          {weakestQuestion}
        </Text>
      </Box>

      {/* QUESTIONS */}

      <Box
        bg="blue.50"
        p={6}
        borderRadius="20px"
        border="1px solid"
        borderColor="blue.100"
      >
        <Text
          fontSize="sm"
          color="blue.600"
          fontWeight="600"
        >
          📚 QUESTIONS ANSWERED
        </Text>

        <Heading
          mt={2}
          color="blue.600"
          fontSize="3xl"
        >
          {scores.length}
        </Heading>

        <Text
          mt={2}
          fontSize="sm"
          color="gray.600"
        >
          Questions evaluated by AI
        </Text>
      </Box>
    </SimpleGrid>

    {/* AI INSIGHT */}

    <Box
      mt={8}
      p={6}
      borderRadius="20px"
      bg="purple.50"
      border="1px solid"
      borderColor="purple.100"
    >
      <Flex
        align="center"
        gap={3}
      >
        <Text fontSize="2xl">
          🤖
        </Text>

        <Heading
          size="md"
          color="purple.700"
        >
          AI Performance Insight
        </Heading>
      </Flex>

      <Text
        mt={4}
        color="gray.700"
        lineHeight="1.8"
      >
        {recommendation}
      </Text>
    </Box>

    {/* PERFORMANCE BREAKDOWN */}

    <Heading
      size="md"
      mt={8}
      mb={5}
    >
      📊 Question Performance
    </Heading>

    <Flex
      direction="column"
      gap={4}
      align="stretch"
    >
      {scores.map((item, index) => (
        <Box
          key={index}
          bg="gray.50"
          p={5}
          borderRadius="18px"
          border="1px solid"
          borderColor="gray.100"
        >
          <Flex
            justify="space-between"
            align="center"
            gap={4}
          >
            <Text
              fontWeight="600"
              maxW="80%"
            >
              Q{index + 1}. {item.question}
            </Text>

            <Badge
              colorScheme={
                item.score >= 8
                  ? "green"
                  : item.score >= 6
                  ? "yellow"
                  : "red"
              }
              fontSize="md"
              px={3}
              py={1}
              borderRadius="full"
            >
              {item.score}/10
            </Badge>
          </Flex>

          <Progress
            mt={4}
            value={item.score * 10}
            colorScheme={
              item.score >= 8
                ? "green"
                : item.score >= 6
                ? "yellow"
                : "red"
            }
            borderRadius="full"
            size="sm"
          />
        </Box>
      ))}
    </Flex>

    {/* RECOMMENDATIONS */}

    <Box
      mt={8}
      p={6}
      bg="orange.50"
      borderRadius="20px"
      border="1px solid"
      borderColor="orange.100"
    >
      <Heading
        size="md"
        color="orange.700"
      >
        💡 What You Should Do Next
      </Heading>

      <Flex
        direction="column"
        gap={3}
        mt={4}
      >
        <Text>
          ✓ Review the answer where you scored {lowestScore}/10.
        </Text>

        <Text>
          ✓ Practice explaining your answers with real examples.
        </Text>

        <Text>
          ✓ Try another interview at a higher difficulty.
        </Text>

        <Text>
          ✓ Focus on improving your weakest concepts.
        </Text>
      </Flex>
    </Box>


    {/* INTERVIEW HISTORY */}

<Box mt={8}>
  <Flex
    justify="space-between"
    align="center"
    mb={5}
  >
    <Box>
      <Heading size="md">
        📈 Interview History
      </Heading>

      <Text
        mt={1}
        color="gray.500"
        fontSize="sm"
      >
        Track your interview performance over time.
      </Text>
    </Box>

    <Badge
      colorScheme="purple"
      px={3}
      py={1}
      borderRadius="full"
    >
      {interviewHistory.length} Interviews
    </Badge>
  </Flex>

  <Flex
    direction="column"
    gap={4}
  >

    {interviewHistory.length >= 2 && (
  <SimpleGrid
    columns={{ base: 1, md: 2 }}
    spacing={5}
    mt={8}
  >
    <Box
      p={6}
      bg="green.50"
      borderRadius="20px"
      border="1px solid"
      borderColor="green.100"
    >
      <Text
        fontSize="sm"
        color="green.600"
        fontWeight="600"
      >
        📈 PERFORMANCE TREND
      </Text>

      <Heading
        mt={2}
        color="green.600"
        fontSize="3xl"
      >
        {(
          interviewHistory[0].score -
          interviewHistory[interviewHistory.length - 1].score
        ).toFixed(1)}
      </Heading>

      <Text
        mt={1}
        color="gray.600"
      >
        Score improvement since your first interview
      </Text>
    </Box>

    <Box
      p={6}
      bg="blue.50"
      borderRadius="20px"
      border="1px solid"
      borderColor="blue.100"
    >
      <Text
        fontSize="sm"
        color="blue.600"
        fontWeight="600"
      >
        🎯 BEST PERFORMANCE
      </Text>

      <Heading
        mt={2}
        color="blue.600"
        fontSize="3xl"
      >
        {Math.max(
          ...interviewHistory.map(
            (interview) => interview.score
          )
        )}
        /10
      </Heading>

      <Text
        mt={1}
        color="gray.600"
      >
        Your highest interview score
      </Text>
    </Box>
  </SimpleGrid>
)}

    {interviewHistory.map((interview, index) => {
      const previousInterview =
        interviewHistory[index + 1];

      const improvement = previousInterview
        ? (interview.score - previousInterview.score).toFixed(1)
        : null;

      return (
        <Box
          key={interview.id}
          p={5}
          bg="gray.50"
          borderRadius="18px"
          border="1px solid"
          borderColor="gray.100"
        >
          <Flex
            justify="space-between"
            align={{ base: "flex-start", md: "center" }}
            direction={{ base: "column", md: "row" }}
            gap={4}
          >
            <Box>
              <Flex
                align="center"
                gap={2}
                flexWrap="wrap"
              >
                <Text fontWeight="700">
                  {interview.role}
                </Text>

                <Badge colorScheme="purple">
                  {interview.difficulty}
                </Badge>
              </Flex>

              <Text
                mt={2}
                fontSize="sm"
                color="gray.500"
              >
                {interview.date} •{" "}
                {interview.questions} Questions
              </Text>
            </Box>

            <Flex
              align="center"
              gap={4}
            >
              {improvement !== null && (
                <Badge
                  colorScheme={
                    Number(improvement) > 0
                      ? "green"
                      : Number(improvement) < 0
                      ? "red"
                      : "gray"
                  }
                  px={3}
                  py={1}
                  borderRadius="full"
                >
                  {Number(improvement) > 0
                    ? `↗ +${improvement}`
                    : Number(improvement) < 0
                    ? `↘ ${improvement}`
                    : "→ 0"}
                </Badge>
              )}

              <Heading
                size="md"
                color={
                  interview.score >= 8
                    ? "green.500"
                    : interview.score >= 6
                    ? "orange.500"
                    : "red.500"
                }
              >
                {interview.score}/10
              </Heading>
            </Flex>
          </Flex>

          <Progress
            mt={4}
            value={interview.score * 10}
            colorScheme={
              interview.score >= 8
                ? "green"
                : interview.score >= 6
                ? "orange"
                : "red"
            }
            borderRadius="full"
            size="sm"
          />
        </Box>
      );
    })}
  </Flex>
</Box>

    {/* ACTION */}

    <Button
      mt={8}
      w="full"
      size="lg"
      bg="#4F46E5"
      color="white"
      _hover={{
        bg: "#4338CA",
        transform: "translateY(-2px)",
      }}
      transition="0.2s"
      onClick={() => {
        setQuestions([]);
        setFeedback(null);
        setAnswer("");
        setScores([]);
        setInterviewFinished(false);
        setCurrentIndex(0);
      }}
    >
      Start New Interview 🔄
    </Button>
  </Box>
)}
                </Box>
              )}
            </Box>
          )}
      </Box>

    </Box>
  );
};

export default InterviewCoach;
