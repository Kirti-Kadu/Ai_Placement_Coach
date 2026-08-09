import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Text,
  Heading,
  SimpleGrid,
  VStack,
  HStack,
  Icon,
  Badge,
  Spinner,
  Divider,
  Progress,
} from "@chakra-ui/react";

import {
  FiBook,
  FiCheckCircle,
  FiClock,
  FiTarget,
  FiTrendingUp,
  FiArrowRight,
  FiPlus,
  FiCpu,
  FiLayers,
  FiCheckSquare,
  FiAward,
  FiZap
} from "react-icons/fi";

import { Link } from "react-router-dom";
import axios from "axios";
import { getConfig } from "../utils/config";
import TaskPieChart from "../componenets/Charts/TaskPieChart";
import ProgressChart from "../componenets/Charts/ProgressChart";


const DashboardCard = ({
  title,
  count,
  icon,
  color,
  subtitle,
}) => {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      p={6}
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.100"
      transition="0.25s"
      _hover={{
        transform: "translateY(-4px)",
        boxShadow: "xl",
      }}
    >
      <Flex justify="space-between" align="center">
        <Box>
          <Text
            color="gray.500"
            fontWeight="600"
            fontSize="sm"
          >
            {title}
          </Text>

          <Heading
            mt={2}
            fontSize="3xl"
            color="gray.800"
          >
            {count}
          </Heading>

          <Text
            mt={2}
            color="gray.400"
            fontSize="sm"
          >
            {subtitle}
          </Text>
        </Box>

        <Flex
          w="60px"
          h="60px"
          borderRadius="full"
          bg={color}
          justify="center"
          align="center"
        >
          <Icon
            as={icon}
            boxSize={7}
            color="white"
          />
        </Flex>
      </Flex>
    </Box>
  );
};

const TaskItem = ({ task }) => {
  return (
    <Flex
      justify="space-between"
      align="center"
      p={5}
      borderRadius="16px"
      bg="gray.50"
      border="1px solid"
      borderColor="gray.100"
      transition="all 0.2s"
      _hover={{
        bg: "white",
        borderColor: "blue.100",
        boxShadow: "sm",
        transform: "translateY(-2px)",
      }}
    >
      <Flex align="center" gap={4} minW={0}>

        {/* Status Icon */}
        <Flex
          w="42px"
          h="42px"
          flexShrink={0}
          borderRadius="12px"
          bg={
            task.completed
              ? "green.50"
              : "orange.50"
          }
          justify="center"
          align="center"
        >
          <Icon
            as={
              task.completed
                ? FiCheckCircle
                : FiClock
            }
            color={
              task.completed
                ? "green.500"
                : "orange.500"
            }
            boxSize={5}
          />
        </Flex>

        {/* Task Information */}
        <Box minW={0}>
          <Text
            fontWeight="600"
            color={
              task.completed
                ? "gray.400"
                : "gray.700"
            }
            textDecoration={
              task.completed
                ? "line-through"
                : "none"
            }
            noOfLines={1}
          >
            {task.title}
          </Text>

          <Flex
            mt={1}
            gap={3}
            align="center"
            wrap="wrap"
          >
            <Text
              fontSize="xs"
              color="gray.400"
            >
              Deadline: {task.deadline}
            </Text>

            <Badge
              fontSize="10px"
              colorScheme={
                task.priority === "High"
                  ? "red"
                  : task.priority === "Medium"
                  ? "orange"
                  : "green"
              }
              borderRadius="full"
              px={2}
            >
              {task.priority}
            </Badge>
          </Flex>
        </Box>
      </Flex>

      {/* Status */}
      <Badge
        flexShrink={0}
        ml={4}
        colorScheme={
          task.completed
            ? "green"
            : "blue"
        }
        borderRadius="full"
        px={3}
        py={1}
      >
        {task.completed
          ? "Completed"
          : "Pending"}
      </Badge>
    </Flex>
  );
};

const SubjectsCard = ({ name }) => {
  return (
    <Flex
      align="center"
      justify="space-between"
      gap={4}
      bg="white"
      borderRadius="16px"
      px={5}
      py={4}
      border="1px solid"
      borderColor="gray.100"
      boxShadow="sm"
      minW={{ base: "100%", sm: "220px" }}
      flex="1"
      transition="all 0.2s"
      cursor="pointer"
      _hover={{
        borderColor: "#C7D2FE",
        //boxShadow="md",
        transform: "translateY(-3px)",
      }}
    >
      <Flex
        align="center"
        gap={3}
      >
        <Flex
          w="42px"
          h="42px"
          borderRadius="12px"
          bg="#EEF2FF"
          justify="center"
          align="center"
        >
          <Icon
            as={FiBook}
            color="#4F46E5"
            boxSize={5}
          />
        </Flex>

        <Box>
          <Text
            fontWeight="600"
            color="gray.700"
          >
            {name}
          </Text>

          <Text
            fontSize="xs"
            color="gray.400"
          >
            Study subject
          </Text>
        </Box>
      </Flex>

      <Icon
        as={FiArrowRight}
        color="gray.400"
      />
    </Flex>
  );
};

const RoadmapCard = ({
  roadmap,
  loadingRoadmap,
}) => {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      p={8}
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.100"
    >
      <Flex align="center" gap={4}>
        <Flex
          w="60px"
          h="60px"
          bg="purple.500"
          borderRadius="2xl"
          justify="center"
          align="center"
        >
          <Icon
            as={FiCpu}
            color="white"
            boxSize={7}
          />
        </Flex>

        <Box>
          <Heading size="md">
            AI Learning Roadmap
          </Heading>

          <Text color="gray.500">
            Personalized roadmap generated by AI
          </Text>
        </Box>
      </Flex>

      {loadingRoadmap ? (
        <Flex
          py={10}
          justify="center"
        >
          <Spinner
            size="xl"
            color="purple.500"
          />
        </Flex>
      ) : roadmap ? (
        <>
          <SimpleGrid
            columns={{
              base: 1,
              md: 3,
            }}
            spacing={5}
            mb={6}
          >
            <Box>
              <Text color="gray.500">
                Goal
              </Text>
              <Heading size="sm">
                {roadmap.goal}
              </Heading>
            </Box>

            <Box>
              <Text color="gray.500">
                Level
              </Text>
              <Heading size="sm">
                {roadmap.level}
              </Heading>
            </Box>

            <Box>
              <Text color="gray.500">
                Duration
              </Text>
              <Heading size="sm">
                {roadmap.duration} Days
              </Heading>
            </Box>
          </SimpleGrid>

          <Divider mb={5} />

          <Box
            bg="gray.50"
            p={5}
            borderRadius="xl"
            whiteSpace="pre-wrap"
            fontSize="sm"
          >
            {roadmap.roadmap}
          </Box>
        </>
      ) : (
        <Flex
          direction="column"
          align="center"
          py={10}
          gap={4}
        >
          <Icon
            as={FiLayers}
            boxSize={14}
            color="gray.300"
          />

          <Heading size="sm">
            No Roadmap Yet
          </Heading>

          <Text color="gray.500">
            Generate your first AI roadmap to
            start your placement journey.
          </Text>
        </Flex>
      )}
    </Box>
  );
};

const Dashboard = () => {
  
  const [roadmap, setRoadmap] = useState(null);
const [loadingRoadmap, setLoadingRoadmap] = useState(false);

  const [stats, setStats] = useState({
  totalSubjects: 0,
  totalTasks: 0,
  completedTasks: 0,
  pendingTasks: 0,
  completion: 0,
});

const [dashboardTasks, setDashboardTasks] = useState([]);
const [dashboardSubjects, setDashboardSubjects] = useState([]);
const [loadingTasks, setLoadingTasks] = useState(true);

const [interviewHistory, setInterviewHistory] = useState(() => {
  const savedHistory = localStorage.getItem("interviewHistory");

  return savedHistory ? JSON.parse(savedHistory) : [];
});

const [readiness, setReadiness] = useState(null);
const [loadingReadiness, setLoadingReadiness] =
  useState(true);

  const [weakAreas, setWeakAreas] = useState([]);
const [loadingWeakAreas, setLoadingWeakAreas] = useState(true);

const [recommendations, setRecommendations] = useState([]);
const [loadingRecommendations, setLoadingRecommendations] =
  useState(true);

const [todayPlan, setTodayPlan] = useState([]);  

  useEffect(() => {
  fetchDashboard();
  fetchRoadmap();
  fetchDashboardTasks();
  fetchReadiness();
  fetchWeakAreas();
  fetchRecommendations();
}, []);

useEffect(() => {
  if (
    !loadingWeakAreas &&
    !loadingRecommendations &&
    !loadingTasks
  ) {
    generateTodayPlan();
  }
}, [
  weakAreas,
  recommendations,
  dashboardTasks,
  loadingWeakAreas,
  loadingRecommendations,
  loadingTasks,
]);

const fetchDashboard = async () => {
  try {
    const res = await axios.get(
      "http://localhost:3008/api/dashboard",
      getConfig(),
    );

    setStats(res.data);
  } catch (err) {
    console.log(err);
  }
};

const fetchDashboardTasks = async () => {
  try {
    setLoadingTasks(true);

    const subjectsRes = await axios.get(
      "http://localhost:3008/api/subjects/all",
      getConfig()
    );

    const subjects = subjectsRes.data;
    
    setDashboardSubjects(subjects);

    let allTasks = [];

    
    for (const subject of subjects) {
      try {
        const tasksRes = await axios.get(
          `http://localhost:3008/api/tasks/${subject._id}`,
          getConfig()
        );

        allTasks = [
          ...allTasks,
          ...tasksRes.data,
        ];
      } catch (error) {
        console.log(
          "Failed to fetch tasks for subject:",
          subject._id
        );
      }
    }

    setDashboardTasks(allTasks);
  } catch (error) {
    console.log(error);
  } finally {
    setLoadingTasks(false);
  }
};

const fetchRoadmap = async () => {
  try {
    setLoadingRoadmap(true);

    const res = await axios.get("/api/roadmap/latest", {
      withCredentials: true,
    });

    setRoadmap(res.data);
  } catch (err) {
    console.log(err);
  } finally {
    setLoadingRoadmap(false);
  }
};



const fetchReadiness = async () => {
  try {
    setLoadingReadiness(true);

    const res = await axios.get(
      "http://localhost:3008/api/readiness",
      getConfig()
    );

    setReadiness(res.data);
  } catch (error) {
    console.log(
      "Readiness Error:",
      error.response?.data || error
    );
  } finally {
    setLoadingReadiness(false);
  }
};

const fetchWeakAreas = async () => {
  try {
    setLoadingWeakAreas(true);

    const res = await axios.get(
      "http://localhost:3008/api/weak-areas",
      getConfig()
    );

    setWeakAreas(
      res.data.weakAreas || []
    );
  } catch (error) {
    console.log(
      "Weak Areas Error:",
      error.response?.data || error
    );
  } finally {
    setLoadingWeakAreas(false);
  }
};

const fetchRecommendations = async () => {
  try {
    setLoadingRecommendations(true);

    const res = await axios.get(
      "http://localhost:3008/api/recommendations",
      getConfig()
    );

    setRecommendations(
      res.data.recommendations || []
    );
  } catch (error) {
    console.log(
      "Recommendations Error:",
      error.response?.data || error
    );
  } finally {
    setLoadingRecommendations(false);
  }
};

const generateTodayPlan = () => {
  const plan = [];

  // 1. Highest-priority AI recommendation
  if (recommendations.length > 0) {
    const recommendation = recommendations[0];

    plan.push({
      title: recommendation.title,
      topic: recommendation.topic,
      action: recommendation.action,
      duration: "30 min",
      priority: recommendation.priority,
      color: "purple",
    });
  }

  // 2. Weakest area
  if (weakAreas.length > 0) {
    const weakArea = weakAreas[0];

    plan.push({
      title: `Practice ${weakArea.topic}`,
      topic: weakArea.topic,
      action: `Improve your ${weakArea.topic} interview performance.`,
      duration: "45 min",
      priority: "High",
      color: "red",
    });
  }

  // 3. Pending task
  const pendingTask = dashboardTasks.find(
    (task) => !task.completed
  );

  if (pendingTask) {
    plan.push({
      title: pendingTask.title,
      topic: "Study Task",
      action: `Complete your pending task before its deadline: ${pendingTask.deadline}`,
      duration: "30 min",
      priority: pendingTask.priority,
      color: "blue",
    });
  }

  setTodayPlan(plan.slice(0, 3));
};

const completedTasks = stats.completedTasks;
const pendingTasks = stats.pendingTasks;

// ================= PLACEMENT READINESS =================

const taskScore = Number(stats.completion) || 0;

const interviewScore =
  interviewHistory.length > 0
    ? interviewHistory.reduce(
        (total, interview) =>
          total + Number(interview.score || 0),
        0
      ) / interviewHistory.length * 10
    : 0;

const consistencyScore = Math.min(
  interviewHistory.length * 20,
  100
);

const placementReadiness = Math.round(
  taskScore * 0.4 +
  interviewScore * 0.4 +
  consistencyScore * 0.2
);

const readinessStatus =
  placementReadiness >= 80
    ? "Excellent"
    : placementReadiness >= 60
    ? "Good Progress"
    : placementReadiness >= 40
    ? "Getting Started"
    : "Needs Improvement";

const readinessColor =
  placementReadiness >= 80
    ? "green"
    : placementReadiness >= 60
    ? "blue"
    : placementReadiness >= 40
    ? "orange"
    : "red";

const readinessRecommendation =
  placementReadiness >= 80
    ? "You are showing strong placement readiness. Focus on advanced interview questions and maintaining consistency."
    : placementReadiness >= 60
    ? "Your preparation is progressing well. Focus on improving your interview performance and completing pending tasks."
    : interviewHistory.length === 0
    ? "Start your first AI mock interview to measure your interview readiness."
    : "Focus on completing your pending tasks and taking more AI mock interviews.";

return (
  <Box
    minH="100vh"
    bg="gray.50"
    w="100%"
    px={{ base: 5, md: 8, lg: 12 }}
    py={8}
  >
    <Flex direction="column" gap={8}>

      {/* ================= HERO ================= */}

      <Box
        bgGradient="linear(to-r, #4F46E5, #6366F1)"
        color="white"
        borderRadius="3xl"
        p={{ base: 8, md: 12 }}
        boxShadow="xl"
      >
        <Flex
          justify="space-between"
          align="center"
          direction={{ base: "column", lg: "row" }}
          gap={8}
        >
          <Box>
            <Text
              fontSize="sm"
              opacity={0.9}
              mb={2}
              letterSpacing="1px"
            >
              AI PLACEMENT COACH
            </Text>

            <Heading
              size="2xl"
              lineHeight="1.2"
            >
              Welcome Back,
              <br />
              Yash 👋
            </Heading>

            <Text
              mt={5}
              maxW="500px"
              fontSize="lg"
              opacity={0.95}
            >
              Stay consistent, complete your daily goals,
              and move one step closer to your dream placement.
            </Text>
          </Box>

          <Flex
            bg="whiteAlpha.200"
            p={7}
            borderRadius="2xl"
            backdropFilter="blur(12px)"
            align="center"
            gap={5}
          >
            <Icon
              as={FiTrendingUp}
              boxSize={10}
            />

            <Box>
              <Text fontSize="sm">
                Completion
              </Text>

              <Heading>
                {stats.completion}%
              </Heading>
            </Box>
          </Flex>
        </Flex>
      </Box>

      {/* ================= STATS ================= */}

      <SimpleGrid
        columns={{
          base: 1,
          sm: 2,
          lg: 5,
        }}
        spacing={6}
      >
        <DashboardCard
          title="Subjects"
          count={stats.totalSubjects}
          subtitle="Registered"
          icon={FiBook}
          color=" #4F46E5"
        />

        <DashboardCard
          title="Tasks"
          count={stats.totalTasks}
          subtitle="Total Tasks"
          icon={FiTarget}
          color="purple.500"
        />

        <DashboardCard
          title="Completed"
          count={stats.completedTasks}
          subtitle="Finished"
          icon={FiCheckCircle}
          color="#10B981"
        />

        <DashboardCard
          title="Pending"
          count={stats.pendingTasks}
          subtitle="Remaining"
          icon={FiClock}
          color="orange.500"
        />

        <DashboardCard
          title="Progress"
          count={`${stats.completion}%`}
          subtitle="Overall"
          icon={FiTrendingUp}
          color="teal.500"
        />
      </SimpleGrid>


      {/* ================= PLACEMENT READINESS ================= */}

<Box
bg="white"
borderRadius="24px"
p={{ base: 6, md: 8 }}
boxShadow="sm"
border="1px solid"
borderColor="gray.100"

>

<Flex
justify="space-between"
align={{ base: "flex-start", md: "center" }}
direction={{ base: "column", md: "row" }}
gap={6}

>

{/* LEFT SIDE */}

<Flex
  align="center"
  gap={5}
>
  <Flex
    w="64px"
    h="64px"
    borderRadius="20px"
    bg="purple.50"
    align="center"
    justify="center"
    flexShrink={0}
  >
    <Icon
      as={FiAward}
      boxSize={8}
      color="purple.500"
    />
  </Flex>

  <Box>
    <Text
      fontSize="sm"
      color="purple.500"
      fontWeight="700"
      letterSpacing="0.5px"
    >
      PLACEMENT READINESS
    </Text>

    <Heading
      mt={1}
      size="md"
      color="gray.800"
    >
      Your placement preparation score
    </Heading>

    <Text
      mt={1}
      fontSize="sm"
      color="gray.500"
    >
      Based on your tasks, interviews, subject coverage,
      and preparation consistency.
    </Text>
  </Box>
</Flex>

{/* SCORE */}

{readiness && (
  <Flex
    align="center"
    gap={4}
    minW={{ md: "220px" }}
  >
    <Box flex="1">
      <Flex
        justify="space-between"
        mb={2}
      >
        <Text
          fontSize="sm"
          fontWeight="600"
          color="gray.600"
        >
          Readiness
        </Text>

        <Text
          fontSize="sm"
          fontWeight="700"
          color={`${readiness.color}.600`}
        >
          {readiness.readinessScore}%
        </Text>
      </Flex>

      <Progress
        value={readiness.readinessScore}
        colorScheme={readiness.color}
        borderRadius="full"
        size="sm"
      />

      <Badge
        mt={3}
        colorScheme={readiness.color}
        borderRadius="full"
        px={3}
        py={1}
      >
        {readiness.level}
      </Badge>
    </Box>
  </Flex>
)}

  </Flex>

{loadingReadiness ? ( <Flex
   justify="center"
   py={10}
 > <Spinner
     size="xl"
     color="purple.500"
   /> </Flex>
) : readiness ? (
<>
{/* BREAKDOWN */}

  <SimpleGrid
    columns={{ base: 1, md: 3 }}
    spacing={4}
    mt={8}
  >
    {/* TASK SCORE */}

    <Box
      bg="blue.50"
      p={5}
      borderRadius="18px"
    >
      <Text
        fontSize="xs"
        fontWeight="700"
        color="blue.600"
      >
        📚 TASK PREPARATION
      </Text>

      <Heading
        mt={2}
        color="blue.600"
        size="lg"
      >
        {readiness.breakdown.taskProgress}%
      </Heading>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.500"
      >
        Completion of your study tasks
      </Text>

      <Progress
        mt={4}
        value={readiness.breakdown.taskProgress}
        colorScheme="blue"
        borderRadius="full"
        size="sm"
      />
    </Box>

    {/* INTERVIEW SCORE */}

    <Box
      bg="purple.50"
      p={5}
      borderRadius="18px"
    >
      <Text
        fontSize="xs"
        fontWeight="700"
        color="purple.600"
      >
        🤖 INTERVIEW PERFORMANCE
      </Text>

      <Heading
        mt={2}
        color="purple.600"
        size="lg"
      >
        {readiness.breakdown.interviewPerformance}%
      </Heading>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.500"
      >
        Average AI interview performance
      </Text>

      <Progress
        mt={4}
        value={readiness.breakdown.interviewPerformance}
        colorScheme="purple"
        borderRadius="full"
        size="sm"
      />
    </Box>

    {/* SUBJECT COVERAGE */}

    <Box
      bg="green.50"
      p={5}
      borderRadius="18px"
    >
      <Text
        fontSize="xs"
        fontWeight="700"
        color="green.600"
      >
        📖 SUBJECT COVERAGE
      </Text>

      <Heading
        mt={2}
        color="green.600"
        size="lg"
      >
        {readiness.breakdown.subjectCoverage}%
      </Heading>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.500"
      >
        Coverage of your preparation subjects
      </Text>

      <Progress
        mt={4}
        value={readiness.breakdown.subjectCoverage}
        colorScheme="green"
        borderRadius="full"
        size="sm"
      />
    </Box>
  </SimpleGrid>

  {/* AI INSIGHT */}

  <Box
    mt={6}
    p={5}
    bg="gray.50"
    borderRadius="18px"
    border="1px solid"
    borderColor="gray.100"
  >
    <Flex
      align="flex-start"
      gap={4}
    >
      <Flex
        w="40px"
        h="40px"
        borderRadius="12px"
        bg="white"
        align="center"
        justify="center"
        flexShrink={0}
      >
        <Icon
          as={FiCpu}
          color="purple.500"
          boxSize={5}
        />
      </Flex>

      <Box>
        <Text
          fontWeight="700"
          color="gray.800"
        >
          💡 Your Preparation Insight
        </Text>

        <Text
          mt={1}
          fontSize="sm"
          color="gray.600"
          lineHeight="1.7"
        >
          {readiness.message}
        </Text>
      </Box>
    </Flex>
  </Box>
</>


) : ( <Flex
   direction="column"
   align="center"
   py={10}
 > <Icon
     as={FiTarget}
     boxSize={12}
     color="gray.300"
   />


  <Heading
    size="sm"
    mt={4}
  >
    No Readiness Data Yet
  </Heading>

  <Text
    mt={2}
    color="gray.500"
    textAlign="center"
  >
    Complete tasks and take an AI interview
    to calculate your placement readiness.
  </Text>
</Flex>


)} </Box>



{/* ================= TODAY'S AI ACTION PLAN ================= */}

<Box
  bg="white"
  borderRadius="24px"
  p={{ base: 6, md: 8 }}
  boxShadow="sm"
  border="1px solid"
  borderColor="gray.100"
>
  <Flex
    justify="space-between"
    align={{ base: "flex-start", md: "center" }}
    direction={{ base: "column", md: "row" }}
    gap={4}
    mb={7}
  >
    <Flex align="center" gap={4}>
      <Flex
        w="48px"
        h="48px"
        borderRadius="14px"
        bg="purple.50"
        align="center"
        justify="center"
      >
        <Icon
          as={FiZap}
          color="purple.500"
          boxSize={6}
        />
      </Flex>

      <Box>
        <Heading size="md">
          Today's AI Action Plan
        </Heading>

        <Text
          mt={1}
          fontSize="sm"
          color="gray.500"
        >
          Your most important preparation activities for today.
        </Text>
      </Box>
    </Flex>

    <Badge
      colorScheme="purple"
      px={4}
      py={2}
      borderRadius="full"
    >
      AI Prioritized
    </Badge>
  </Flex>

  {todayPlan.length === 0 ? (
    <Flex
      direction="column"
      align="center"
      py={10}
      textAlign="center"
    >
      <Icon
        as={FiTarget}
        boxSize={12}
        color="gray.300"
      />

      <Heading
        size="sm"
        mt={4}
      >
        No Action Plan Yet
      </Heading>

      <Text
        mt={2}
        color="gray.500"
        fontSize="sm"
        maxW="450px"
      >
        Complete an interview, add some tasks,
        or generate recommendations to create
        your personalized action plan.
      </Text>
    </Flex>
  ) : (
    <Flex
      direction="column"
      gap={4}
    >
      {todayPlan.map((item, index) => (
        <Flex
          key={index}
          align="center"
          gap={4}
          p={5}
          bg="gray.50"
          borderRadius="18px"
          border="1px solid"
          borderColor="gray.100"
          transition="all 0.2s"
          _hover={{
            bg: "white",
            borderColor: "purple.200",
            boxShadow: "sm",
            transform: "translateY(-2px)",
          }}
        >
          {/* NUMBER */}

          <Flex
            w="42px"
            h="42px"
            borderRadius="12px"
            bg="purple.100"
            color="purple.600"
            align="center"
            justify="center"
            fontWeight="700"
            flexShrink={0}
          >
            {index + 1}
          </Flex>

          {/* CONTENT */}

          <Box flex="1">
            <Flex
              justify="space-between"
              align="center"
              gap={3}
              wrap="wrap"
            >
              <Heading size="sm">
                {item.title}
              </Heading>

              <Badge
                colorScheme={
                  item.priority === "High"
                    ? "red"
                    : item.priority === "Medium"
                    ? "orange"
                    : "green"
                }
                borderRadius="full"
              >
                {item.priority}
              </Badge>
            </Flex>

            <Text
              mt={1}
              fontSize="xs"
              color="purple.600"
              fontWeight="600"
            >
              {item.topic}
            </Text>

            <Text
              mt={2}
              fontSize="sm"
              color="gray.600"
            >
              {item.action}
            </Text>
          </Box>

          {/* TIME */}

          <Badge
            display={{ base: "none", md: "block" }}
            colorScheme="blue"
            borderRadius="full"
            px={3}
          >
            ⏱ {item.duration}
          </Badge>
        </Flex>
      ))}
    </Flex>
  )}
</Box>


    

{/* ================= WEAK AREAS ================= */}

<Box
  bg="white"
  borderRadius="24px"
  p={{ base: 6, md: 8 }}
  boxShadow="sm"
  border="1px solid"
  borderColor="gray.100"
>
  <Flex
    justify="space-between"
    align={{ base: "flex-start", md: "center" }}
    direction={{ base: "column", md: "row" }}
    gap={4}
    mb={7}
  >
    <Box>
      <Flex align="center" gap={3}>
        <Flex
          w="42px"
          h="42px"
          borderRadius="12px"
          bg="red.50"
          align="center"
          justify="center"
        >
          <Icon
            as={FiTarget}
            color="red.500"
            boxSize={5}
          />
        </Flex>

        <Box>
          <Heading size="md">
            Areas to Improve
          </Heading>

          <Text
            mt={1}
            fontSize="sm"
            color="gray.500"
          >
            Topics where you need more practice.
          </Text>
        </Box>
      </Flex>
    </Box>

    <Badge
      colorScheme="red"
      px={4}
      py={2}
      borderRadius="full"
    >
      AI Analysis
    </Badge>
  </Flex>

  {loadingWeakAreas ? (
    <Flex
      justify="center"
      py={10}
    >
      <Spinner
        size="lg"
        color="red.500"
      />
    </Flex>
  ) : weakAreas.length === 0 ? (
    <Flex
      direction="column"
      align="center"
      py={10}
      textAlign="center"
    >
      <Icon
        as={FiTrendingUp}
        boxSize={12}
        color="green.400"
      />

      <Heading
        size="sm"
        mt={4}
      >
        No Weak Areas Detected
      </Heading>

      <Text
        mt={2}
        color="gray.500"
        fontSize="sm"
        maxW="450px"
      >
        Complete an AI interview to get
        personalized topic analysis.
      </Text>
    </Flex>
  ) : (
    <SimpleGrid
      columns={{
        base: 1,
        md: 3,
      }}
      spacing={5}
    >
      {weakAreas.map(
        (area, index) => (
          <Box
            key={area.topic}
            bg={
              index === 0
                ? "red.50"
                : index === 1
                ? "orange.50"
                : "yellow.50"
            }
            borderRadius="18px"
            p={6}
            border="1px solid"
            borderColor={
              index === 0
                ? "red.100"
                : index === 1
                ? "orange.100"
                : "yellow.100"
            }
          >
            <Flex
              justify="space-between"
              align="center"
            >
              <Badge
                colorScheme={
                  index === 0
                    ? "red"
                    : index === 1
                    ? "orange"
                    : "yellow"
                }
                borderRadius="full"
              >
                {index === 0
                  ? "Needs Attention"
                  : index === 1
                  ? "Improve"
                  : "Practice More"}
              </Badge>

              <Text
                fontSize="sm"
                color="gray.500"
              >
                {area.attempts}{" "}
                attempt
                {area.attempts !== 1
                  ? "s"
                  : ""}
              </Text>
            </Flex>

            <Heading
              size="md"
              mt={5}
              color="gray.800"
            >
              {area.topic}
            </Heading>

            <Text
              mt={3}
              fontSize="sm"
              color="gray.500"
            >
              Average interview score
            </Text>

            <Heading
              mt={1}
              fontSize="3xl"
              color={
                index === 0
                  ? "red.500"
                  : index === 1
                  ? "orange.500"
                  : "yellow.600"
              }
            >
              {area.averageScore}/10
            </Heading>

            <Progress
              mt={4}
              value={
                area.averageScore * 10
              }
              colorScheme={
                index === 0
                  ? "red"
                  : index === 1
                  ? "orange"
                  : "yellow"
              }
              borderRadius="full"
              size="sm"
            />
          </Box>
        )
      )}
    </SimpleGrid>
  )}
</Box>

{/* ================= AI RECOMMENDATIONS ================= */}

<Box
  bg="white"
  borderRadius="24px"
  p={{ base: 6, md: 8 }}
  boxShadow="sm"
  border="1px solid"
  borderColor="gray.100"
>
  <Flex
    justify="space-between"
    align={{ base: "flex-start", md: "center" }}
    direction={{ base: "column", md: "row" }}
    gap={4}
    mb={7}
  >
    <Flex align="center" gap={3}>
      <Flex
        w="44px"
        h="44px"
        borderRadius="14px"
        bg="purple.50"
        align="center"
        justify="center"
      >
        <Icon
          as={FiCpu}
          color="purple.500"
          boxSize={6}
        />
      </Flex>

      <Box>
        <Heading size="md">
          AI Recommendations
        </Heading>

        <Text
          mt={1}
          fontSize="sm"
          color="gray.500"
        >
          Personalized actions based on your
          interview performance.
        </Text>
      </Box>
    </Flex>

    <Badge
      colorScheme="purple"
      px={4}
      py={2}
      borderRadius="full"
    >
      Personalized for You
    </Badge>
  </Flex>

  {loadingRecommendations ? (
    <Flex
      justify="center"
      py={10}
    >
      <Spinner
        size="lg"
        color="purple.500"
      />
    </Flex>
  ) : recommendations.length === 0 ? (
    <Flex
      direction="column"
      align="center"
      textAlign="center"
      py={10}
    >
      <Icon
        as={FiCpu}
        boxSize={12}
        color="gray.300"
      />

      <Heading
        size="sm"
        mt={4}
      >
        No Recommendations Yet
      </Heading>

      <Text
        mt={2}
        color="gray.500"
        fontSize="sm"
        maxW="450px"
      >
        Complete an AI interview to receive
        personalized study recommendations.
      </Text>
    </Flex>
  ) : (
    <Flex
      direction="column"
      gap={4}
    >
      {recommendations.map(
        (recommendation, index) => (
          <Flex
            key={index}
            align="flex-start"
            gap={4}
            p={5}
            borderRadius="18px"
            bg="gray.50"
            border="1px solid"
            borderColor="gray.100"
            transition="all 0.2s"
            _hover={{
              bg: "white",
              borderColor: "purple.200",
              boxShadow: "sm",
              transform: "translateY(-2px)",
            }}
          >
            <Flex
              w="42px"
              h="42px"
              flexShrink={0}
              borderRadius="12px"
              bg={
                recommendation.priority ===
                "High"
                  ? "red.50"
                  : "orange.50"
              }
              align="center"
              justify="center"
            >
              <Text
                fontWeight="700"
                color={
                  recommendation.priority ===
                  "High"
                    ? "red.500"
                    : "orange.500"
                }
              >
                {index + 1}
              </Text>
            </Flex>

            <Box flex="1">
              <Flex
                justify="space-between"
                align="center"
                gap={3}
                wrap="wrap"
              >
                <Heading size="sm">
                  {recommendation.title}
                </Heading>

                <Badge
                  colorScheme={
                    recommendation.priority ===
                    "High"
                      ? "red"
                      : "orange"
                  }
                  borderRadius="full"
                >
                  {recommendation.priority}
                </Badge>
              </Flex>

              <Text
                mt={2}
                fontSize="sm"
                color="purple.600"
                fontWeight="600"
              >
                {recommendation.topic}
              </Text>

              <Text
                mt={2}
                fontSize="sm"
                color="gray.600"
                lineHeight="1.7"
              >
                {recommendation.action}
              </Text>
            </Box>
          </Flex>
        )
      )}
    </Flex>
  )}
</Box>

      {/* ================= TODAY TASKS ================= */}

      <Box
  bg="white"
  borderRadius="24px"
  p={{ base: 6, md: 8 }}
  boxShadow="sm"
  border="1px solid"
  borderColor="gray.100"
>
  <Flex
    justify="space-between"
    align={{ base: "flex-start", md: "center" }}
    direction={{ base: "column", md: "row" }}
    gap={3}
    mb={7}
  >
    <Box>
      <Heading
        size="md"
        color="gray.800"
      >
        Today's Tasks
      </Heading>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.500"
      >
        Stay consistent and complete your study goals.
      </Text>
    </Box>

    <Badge
      colorScheme="blue"
      px={4}
      py={2}
      borderRadius="full"
    >
      {dashboardTasks.length} Tasks
    </Badge>
  </Flex>

  <Flex
    direction="column"
    gap={3}
  >
    {loadingTasks ? (
      <Flex
        justify="center"
        py={8}
      >
        <Spinner
          size="lg"
          color="blue.500"
        />
      </Flex>
    ) : dashboardTasks.length === 0 ? (
      <Flex
        direction="column"
        align="center"
        py={10}
      >
        <Icon
          as={FiCheckSquare}
          boxSize={12}
          color="gray.300"
        />

        <Heading
          size="sm"
          mt={4}
          color="gray.600"
        >
          No tasks yet
        </Heading>

        <Text
          mt={2}
          fontSize="sm"
          color="gray.400"
          textAlign="center"
        >
          Add tasks to start tracking your preparation.
        </Text>
      </Flex>
    ) : (
      dashboardTasks
        .slice(0, 5)
        .map((task) => (
          <TaskItem
            key={task._id}
            task={task}
          />
        ))
    )}
  </Flex>

  {dashboardTasks.length > 5 && (
    <Flex
      justify="center"
      mt={6}
    >
      <Button
        as={Link}
        to="/subjects"
        variant="ghost"
        color="#4F46E5"
        rightIcon={<FiArrowRight />}
        _hover={{
          bg: "blue.50",
        }}
      >
        View All Tasks
      </Button>
    </Flex>
  )}
</Box>

      {/* ================= ANALYTICS ================= */}

<Box>
  <Heading
    size="lg"
    mb={6}
    color="gray.700"
  >
    Learning Analytics
  </Heading>

  <SimpleGrid
    columns={{
      base: 1,
      lg: 2,
    }}
    spacing={8}
  >

    {/* PIE CHART */}

    <Box
      bg="white"
      p={8}
      borderRadius="24px"
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.100"
    >
      <Heading
        size="md"
        mb={6}
      >
        Task Distribution
      </Heading>

      <TaskPieChart
        completed={completedTasks}
        pending={pendingTasks}
      />
    </Box>


    {/* PROGRESS CHART */}

    <Box
      bg="white"
      p={8}
      borderRadius="24px"
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.100"
    >
      <Heading
        size="md"
        mb={6}
      >
        Progress Trend
      </Heading>

      <ProgressChart
        completion={stats.completion}
      />
    </Box>

  </SimpleGrid>
</Box>

      {/* ================= AI ROADMAP ================= */}

      <RoadmapCard
        roadmap={roadmap}
        loadingRoadmap={loadingRoadmap}
      />

      {/* ================= SUBJECTS ================= */}

      <Box
  bg="white"
  borderRadius="24px"
  p={{ base: 6, md: 8 }}
  boxShadow="sm"
  border="1px solid"
  borderColor="gray.100"
>
  <Flex
    justify="space-between"
    align="center"
    mb={7}
  >
    <Box>
      <Heading
        size="md"
        color="gray.800"
      >
        Recent Subjects
      </Heading>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.500"
      >
        Your current placement preparation subjects.
      </Text>
    </Box>

    <Button
      as={Link}
      to="/subjects"
      variant="ghost"
      color="#4F46E5"
      rightIcon={<FiArrowRight />}
      display={{ base: "none", md: "flex" }}
      _hover={{
        bg: "blue.50",
      }}
    >
      View All
    </Button>
  </Flex>

  {dashboardSubjects.length === 0 ? (
    <Flex
      direction="column"
      align="center"
      py={8}
    >
      <Icon
        as={FiBook}
        boxSize={12}
        color="gray.300"
      />

      <Text
        mt={4}
        fontWeight="600"
        color="gray.600"
      >
        No subjects added yet
      </Text>

      <Text
        mt={1}
        fontSize="sm"
        color="gray.400"
      >
        Add your first subject to begin.
      </Text>
    </Flex>
  ) : (
    <SimpleGrid
      columns={{
        base: 1,
        sm: 2,
        lg: 3,
      }}
      spacing={4}
    >
      {dashboardSubjects
        .slice(0, 6)
        .map((subject) => (
          <SubjectsCard
            key={subject._id}
            name={subject.name}
          />
        ))}
    </SimpleGrid>
  )}

  <Button
    as={Link}
    to="/subjects"
    mt={6}
    w="full"
    display={{ base: "flex", md: "none" }}
    variant="outline"
    borderColor="#4F46E5"
    color="#4F46E5"
    rightIcon={<FiArrowRight />}
  >
    View All Subjects
  </Button>
</Box>

      {/* ================= ACTION BUTTONS ================= */}

      <Flex
        justify="center"
        gap={5}
        wrap="wrap"
      >
        <Button
          as={Link}
          to="/subjects"
          leftIcon={<FiPlus />}
          colorScheme="blue"
          size="lg"
          borderRadius="full"
          px={8}
          boxShadow="md"
          _hover={{
            transform: "translateY(-3px)",
          }}
        >
          Add Subject
        </Button>

        <Button
          as={Link}
          to="/subjects"
          leftIcon={<FiArrowRight />}
          variant="outline"
          //colorScheme="linkedin"
          size="lg"
          variant="outline"

borderColor="#4F46E5"

color="#4F46E5"

_hover={{
    bg:"#EEF2FF"
}}
          borderRadius="full"
          px={8}
          _hover={{
            bg: "blue.50",
            transform: "translateY(-3px)",
          }}
        >
          View Subjects
        </Button>
      </Flex>

    </Flex>
  </Box>
);
};



export default Dashboard;
