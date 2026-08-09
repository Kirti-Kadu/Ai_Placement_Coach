import { useState } from "react";
import axios from "axios";
import { getConfig } from "../utils/config";

import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  Input,
  Select,
  Icon,
  Spinner,
  Badge,
  SimpleGrid,
  Progress,
} from "@chakra-ui/react";

import {
  FiCpu,
  FiTarget,
  FiTrendingUp,
  FiCalendar,
  FiZap,
} from "react-icons/fi";

export default function Roadmap() {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [duration, setDuration] = useState(30);

  const [roadmap, setRoadmap] = useState("");
  const [loading, setLoading] = useState(false);

  const [readiness, setReadiness] = useState(null);

  const generateRoadmap = async () => {
    if (!goal.trim()) {
      alert("Please enter your target goal");
      return;
    }

    try {
      setLoading(true);
      setRoadmap("");

      // Get interview history saved by InterviewCoach
      const savedHistory =
        localStorage.getItem("interviewHistory");

      const interviewHistory = savedHistory
        ? JSON.parse(savedHistory)
        : [];

      // Calculate average interview score
      const averageInterviewScore =
        interviewHistory.length > 0
          ? interviewHistory.reduce(
              (total, interview) =>
                total + Number(interview.score || 0),
              0
            ) / interviewHistory.length
          : 0;

      // Practice consistency
      const consistencyScore = Math.min(
        interviewHistory.length * 20,
        100
      );

      /*
        We don't have to duplicate backend data here.

        The Dashboard already calculates readiness,
        but the roadmap API can calculate/use these
        preparation values independently.
      */

      console.log("TOKEN EXISTS:", !!localStorage.getItem("token"));
console.log("TOKEN:", localStorage.getItem("token"));
console.log("CONFIG:", getConfig());

      const res = await axios.post(
        "http://localhost:3008/api/roadmap/generate",
        {
          goal,
          level,
          duration,

          

          preparationData: {
            interviewCount: interviewHistory.length,

            averageInterviewScore:
              Number(averageInterviewScore.toFixed(1)),

            consistencyScore,

            interviewHistory: interviewHistory.map(
              (interview) => ({
                role: interview.role,
                difficulty: interview.difficulty,
                score: interview.score,
              })
            ),
          },
        },
        getConfig(),
        {
          withCredentials: true,
        }
      );

      setRoadmap(res.data.roadmap);

      if (res.data.readiness) {
        setReadiness(res.data.readiness);
      }
    } catch (err) {
      console.log(
        "Roadmap generation error:",
        err.response?.data || err
      );

      alert(
        err.response?.data?.message ||
          "Failed to generate roadmap"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      bg="gray.50"
      minH="100vh"
      px={{ base: 5, md: 10 }}
      py={10}
    >
      {/* HERO */}

      <Box
        bgGradient="linear(to-r,#4F46E5,#6366F1)"
        borderRadius="24px"
        color="white"
        p={{ base: 8, md: 12 }}
        mb={10}
        boxShadow="xl"
      >
        <Flex
          justify="space-between"
          align="center"
          wrap="wrap"
          gap={6}
        >
          <Box>
            <Heading size="2xl">
              🤖 AI Placement Roadmap
            </Heading>

            <Text
              mt={4}
              fontSize="lg"
              opacity={0.9}
              maxW="650px"
            >
              Generate a personalized preparation roadmap
              based on your goal, skill level and actual
              interview performance.
            </Text>

            <Badge
              mt={5}
              px={4}
              py={2}
              borderRadius="full"
              colorScheme="whiteAlpha"
            >
              Powered by AI
            </Badge>
          </Box>

          <Flex
            w="90px"
            h="90px"
            borderRadius="22px"
            bg="whiteAlpha.300"
            justify="center"
            align="center"
          >
            <Icon
              as={FiCpu}
              boxSize={12}
            />
          </Flex>
        </Flex>
      </Box>

      {/* FORM */}

      <Box
        bg="white"
        borderRadius="20px"
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
        p={8}
        mb={10}
      >
        <Heading
          size="md"
          mb={6}
        >
          Roadmap Details
        </Heading>

        <Flex
          direction="column"
          gap={5}
        >
          <Box>
            <Text
              mb={2}
              fontWeight="600"
            >
              Target Goal
            </Text>

            <Input
              size="lg"
              placeholder="Crack TCS Digital, Become a Full Stack Developer..."
              value={goal}
              onChange={(e) =>
                setGoal(e.target.value)
              }
            />
          </Box>

          <Box>
            <Text
              mb={2}
              fontWeight="600"
            >
              Current Level
            </Text>

            <Select
              size="lg"
              value={level}
              onChange={(e) =>
                setLevel(e.target.value)
              }
            >
              <option value="Beginner">
                Beginner
              </option>

              <option value="Intermediate">
                Intermediate
              </option>

              <option value="Advanced">
                Advanced
              </option>
            </Select>
          </Box>

          <Box>
            <Text
              mb={2}
              fontWeight="600"
            >
              Preparation Duration
            </Text>

            <Select
              size="lg"
              value={duration}
              onChange={(e) =>
                setDuration(Number(e.target.value))
              }
            >
              <option value={30}>
                30 Days
              </option>

              <option value={60}>
                60 Days
              </option>

              <option value={90}>
                90 Days
              </option>
            </Select>
          </Box>

          <Button
            mt={2}
            bg="#4F46E5"
            color="white"
            size="lg"
            leftIcon={
              <Icon as={FiZap} />
            }
            _hover={{
              bg: "#4338CA",
              transform: "translateY(-2px)",
            }}
            transition="0.25s"
            onClick={generateRoadmap}
            isLoading={loading}
            loadingText="AI is analyzing..."
          >
            Generate Personalized Roadmap
          </Button>
        </Flex>
      </Box>

      {/* READINESS */}

      {readiness && (
        <Box
          bg="white"
          borderRadius="20px"
          p={8}
          mb={10}
          boxShadow="sm"
        >
          <Flex
            align="center"
            gap={4}
            mb={5}
          >
            <Icon
              as={FiTarget}
              boxSize={7}
              color="purple.500"
            />

            <Box>
              <Heading size="md">
                Your Placement Readiness
              </Heading>

              <Text
                color="gray.500"
                fontSize="sm"
              >
                AI analyzed your current preparation.
              </Text>
            </Box>
          </Flex>

          <Flex
            align="center"
            gap={5}
          >
            <Heading
              fontSize="4xl"
              color="purple.600"
            >
              {readiness.score}%
            </Heading>

            <Box flex="1">
              <Progress
                value={readiness.score}
                colorScheme="purple"
                borderRadius="full"
                size="sm"
              />

              <Text
                mt={2}
                fontSize="sm"
                color="gray.500"
              >
                {readiness.message}
              </Text>
            </Box>
          </Flex>
        </Box>
      )}

      {/* ROADMAP OUTPUT */}

      <Box
        bg="white"
        borderRadius="20px"
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
        p={8}
      >
        <Flex
          justify="space-between"
          align="center"
          mb={6}
        >
          <Heading size="md">
            AI Personalized Roadmap
          </Heading>

          <Badge
            colorScheme="purple"
            borderRadius="full"
            px={3}
          >
            AI Output
          </Badge>
        </Flex>

        {loading ? (
          <Flex
            direction="column"
            align="center"
            py={16}
            gap={5}
          >
            <Spinner
              size="xl"
              color="purple.500"
              thickness="4px"
            />

            <Heading size="sm">
              AI is analyzing your preparation...
            </Heading>

            <Text color="gray.500">
              Building a roadmap based on your
              performance.
            </Text>
          </Flex>
        ) : roadmap ? (
          <>
            <Box
              bg="gray.50"
              borderRadius="16px"
              p={6}
              border="1px solid"
              borderColor="gray.200"
            >
              <Text
                whiteSpace="pre-wrap"
                lineHeight="1.9"
                color="gray.700"
                fontSize="md"
              >
                {roadmap}
              </Text>
            </Box>

            <Flex
              mt={6}
              gap={4}
              justify="flex-end"
              wrap="wrap"
            >
              <Button
                colorScheme="linkedin"
                onClick={() =>
                  navigator.clipboard.writeText(
                    roadmap
                  )
                }
              >
                📋 Copy Roadmap
              </Button>

              <Button
                variant="outline"
                colorScheme="purple"
                onClick={() =>
                  window.print()
                }
              >
                📄 Download / Print
              </Button>
            </Flex>
          </>
        ) : (
          <Flex
            direction="column"
            align="center"
            py={16}
            gap={5}
          >
            <Flex
              w="90px"
              h="90px"
              borderRadius="20px"
              bg="purple.50"
              justify="center"
              align="center"
            >
              <Icon
                as={FiCpu}
                boxSize={12}
                color="purple.500"
              />
            </Flex>

            <Heading size="md">
              No Roadmap Generated
            </Heading>

            <Text
              color="gray.500"
              textAlign="center"
              maxW="500px"
            >
              Enter your goal and preparation duration.
              AI will analyze your interview history and
              create a personalized placement roadmap.
            </Text>
          </Flex>
        )}
      </Box>

      {/* FOOTER */}

      <Box
        mt={10}
        textAlign="center"
        color="gray.500"
      >
        <Text fontSize="sm">
          💡 Your roadmap adapts to your actual
          preparation and interview performance.
        </Text>
      </Box>
    </Box>
  );
}