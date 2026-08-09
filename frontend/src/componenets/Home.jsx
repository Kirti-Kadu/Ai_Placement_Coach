import React from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Icon,
  Badge,
} from "@chakra-ui/react";

import {
  FiBookOpen,
  FiCheckSquare,
  FiCpu,
  FiTarget,
  FiTrendingUp,
  FiArrowRight,
  FiAward,
} from "react-icons/fi";

import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: FiBookOpen,
      title: "Smart Study Management",
      description:
        "Organize your placement subjects, create tasks, set deadlines, and keep your preparation structured.",
      color: "blue",
      tag: "Plan",
    },
    {
      icon: FiCpu,
      title: "AI Learning Roadmap",
      description:
        "Generate a personalized study roadmap based on your target role, current level, and preparation duration.",
      color: "purple",
      tag: "AI Powered",
    },
    {
      icon: FiTarget,
      title: "AI Mock Interviews",
      description:
        "Practice technical interview questions and receive AI-powered evaluation, scores, and feedback.",
      color: "orange",
      tag: "Practice",
    },
    {
      icon: FiTrendingUp,
      title: "Placement Readiness",
      description:
        "Track your preparation using tasks, interview performance, subject coverage, and consistency.",
      color: "green",
      tag: "Track",
    },
    {
      icon: FiAward,
      title: "Weak Area Analysis",
      description:
        "Identify topics where you are struggling and understand which areas need more practice.",
      color: "red",
      tag: "Improve",
    },
    {
      icon: FiCheckSquare,
      title: "AI Recommendations",
      description:
        "Get personalized preparation recommendations based on your interview performance and progress.",
      color: "cyan",
      tag: "Personalized",
    },
  ];

  return (
    <Box
      minH="100vh"
      bg="gray.50"
      color="gray.800"
    >
      {/* ================= HERO ================= */}

      <Box
        bgGradient="linear(to-br, #4338CA, #6366F1, #7C3AED)"
        color="white"
        px={{ base: 6, md: 12 }}
        py={{ base: 20, md: 28 }}
      >
        <Flex
          direction="column"
          align="center"
          textAlign="center"
          maxW="900px"
          mx="auto"
        >
          <Badge
            bg="whiteAlpha.200"
            color="white"
            px={4}
            py={2}
            borderRadius="full"
            fontSize="sm"
            mb={6}
          >
            🤖 AI-Powered Placement Preparation
          </Badge>

          <Heading
            fontSize={{
              base: "4xl",
              md: "6xl",
            }}
            lineHeight="1.1"
            fontWeight="800"
          >
            Prepare Smarter.
            <br />
            <Text
              as="span"
              color="purple.100"
            >
              Get Placement Ready.
            </Text>
          </Heading>

          <Text
            mt={6}
            maxW="700px"
            fontSize={{
              base: "md",
              md: "xl",
            }}
            color="whiteAlpha.900"
            lineHeight="1.7"
          >
            AI Placement Coach helps you organize your preparation,
            build personalized learning roadmaps, practice AI mock
            interviews, and understand your placement readiness.
          </Text>

          {/* BUTTONS */}

          <Flex
            mt={10}
            gap={4}
            wrap="wrap"
            justify="center"
          >
            <Button
              as={Link}
              to="/register"
              size="lg"
              bg="white"
              color="purple.600"
              px={8}
              borderRadius="full"
              rightIcon={<FiArrowRight />}
              _hover={{
                bg: "purple.50",
                transform: "translateY(-2px)",
              }}
            >
              Get Started
            </Button>

            <Button
              as={Link}
              to="/login"
              size="lg"
              variant="outline"
              color="white"
              borderColor="whiteAlpha.600"
              px={8}
              borderRadius="full"
              _hover={{
                bg: "whiteAlpha.200",
                transform: "translateY(-2px)",
              }}
            >
              Login
            </Button>
          </Flex>

          {/* SMALL STATS */}

          <Flex
            mt={14}
            gap={{
              base: 6,
              md: 12,
            }}
            justify="center"
            wrap="wrap"
          >
            <Box>
              <Heading fontSize="2xl">
                AI
              </Heading>
              <Text
                fontSize="sm"
                color="whiteAlpha.700"
              >
                Powered Preparation
              </Text>
            </Box>

            <Box>
              <Heading fontSize="2xl">
                24/7
              </Heading>
              <Text
                fontSize="sm"
                color="whiteAlpha.700"
              >
                Practice Anytime
              </Text>
            </Box>

            <Box>
              <Heading fontSize="2xl">
                360°
              </Heading>
              <Text
                fontSize="sm"
                color="whiteAlpha.700"
              >
                Preparation Tracking
              </Text>
            </Box>
          </Flex>
        </Flex>
      </Box>

      {/* ================= FEATURES ================= */}

      <Box
        maxW="1200px"
        mx="auto"
        px={{ base: 6, md: 10 }}
        py={{ base: 16, md: 24 }}
      >
        <Flex
          direction="column"
          align="center"
          textAlign="center"
          mb={12}
        >
          <Badge
            colorScheme="purple"
            px={4}
            py={2}
            borderRadius="full"
            mb={4}
          >
            EVERYTHING YOU NEED
          </Badge>

          <Heading
            fontSize={{
              base: "3xl",
              md: "4xl",
            }}
          >
            One Platform for Your
            <Text
              as="span"
              color="purple.500"
            >
              {" "}Placement Journey
            </Text>
          </Heading>

          <Text
            mt={4}
            maxW="650px"
            color="gray.500"
            fontSize="lg"
          >
            From planning what to study to testing your interview
            skills, AI Placement Coach brings your preparation
            into one place.
          </Text>
        </Flex>

        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 3,
          }}
          spacing={6}
        >
          {features.map((feature) => (
            <Box
              key={feature.title}
              bg="white"
              border="1px solid"
              borderColor="gray.100"
              borderRadius="2xl"
              p={7}
              boxShadow="sm"
              transition="all 0.25s"
              _hover={{
                transform: "translateY(-6px)",
                boxShadow: "xl",
                borderColor: `${feature.color}.200`,
              }}
            >
              <Flex
                justify="space-between"
                align="center"
              >
                <Flex
                  w="52px"
                  h="52px"
                  borderRadius="16px"
                  bg={`${feature.color}.50`}
                  align="center"
                  justify="center"
                >
                  <Icon
                    as={feature.icon}
                    boxSize={6}
                    color={`${feature.color}.500`}
                  />
                </Flex>

                <Badge
                  colorScheme={feature.color}
                  borderRadius="full"
                  px={3}
                >
                  {feature.tag}
                </Badge>
              </Flex>

              <Heading
                mt={6}
                size="md"
              >
                {feature.title}
              </Heading>

              <Text
                mt={3}
                color="gray.500"
                lineHeight="1.7"
                fontSize="sm"
              >
                {feature.description}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>

      {/* ================= HOW IT WORKS ================= */}

      <Box
        bg="white"
        py={{ base: 16, md: 24 }}
        px={{ base: 6, md: 10 }}
      >
        <Box
          maxW="1100px"
          mx="auto"
        >
          <Flex
            direction="column"
            align="center"
            textAlign="center"
            mb={14}
          >
            <Heading
              fontSize={{
                base: "3xl",
                md: "4xl",
              }}
            >
              How It Works
            </Heading>

            <Text
              mt={4}
              color="gray.500"
              maxW="600px"
            >
              Follow a simple cycle to continuously improve
              your placement preparation.
            </Text>
          </Flex>

          <SimpleGrid
            columns={{
              base: 1,
              md: 3,
            }}
            spacing={8}
          >
            <Box textAlign="center">
              <Flex
                mx="auto"
                w="64px"
                h="64px"
                borderRadius="full"
                bg="blue.50"
                color="blue.500"
                align="center"
                justify="center"
                fontWeight="800"
                fontSize="xl"
              >
                01
              </Flex>

              <Heading
                mt={5}
                size="md"
              >
                Plan
              </Heading>

              <Text
                mt={2}
                color="gray.500"
                fontSize="sm"
              >
                Add subjects, create tasks, and generate
                an AI-powered learning roadmap.
              </Text>
            </Box>

            <Box textAlign="center">
              <Flex
                mx="auto"
                w="64px"
                h="64px"
                borderRadius="full"
                bg="purple.50"
                color="purple.500"
                align="center"
                justify="center"
                fontWeight="800"
                fontSize="xl"
              >
                02
              </Flex>

              <Heading
                mt={5}
                size="md"
              >
                Practice
              </Heading>

              <Text
                mt={2}
                color="gray.500"
                fontSize="sm"
              >
                Take AI mock interviews and receive
                instant feedback on your answers.
              </Text>
            </Box>

            <Box textAlign="center">
              <Flex
                mx="auto"
                w="64px"
                h="64px"
                borderRadius="full"
                bg="green.50"
                color="green.500"
                align="center"
                justify="center"
                fontWeight="800"
                fontSize="xl"
              >
                03
              </Flex>

              <Heading
                mt={5}
                size="md"
              >
                Improve
              </Heading>

              <Text
                mt={2}
                color="gray.500"
                fontSize="sm"
              >
                Analyze weak areas, follow recommendations,
                and improve your readiness score.
              </Text>
            </Box>
          </SimpleGrid>
        </Box>
      </Box>

      {/* ================= CTA ================= */}

      <Box
        px={{ base: 6, md: 10 }}
        py={20}
        bg="gray.50"
      >
        <Box
          maxW="1000px"
          mx="auto"
          bgGradient="linear(to-r, purple.600, blue.600)"
          color="white"
          borderRadius="3xl"
          p={{
            base: 8,
            md: 14,
          }}
          textAlign="center"
          boxShadow="xl"
        >
          <Heading
            fontSize={{
              base: "3xl",
              md: "4xl",
            }}
          >
            Ready to Start Your
            <br />
            Placement Journey?
          </Heading>

          <Text
            mt={4}
            color="whiteAlpha.800"
            maxW="600px"
            mx="auto"
          >
            Build your preparation plan, practice with AI,
            and track your progress toward placement success.
          </Text>

          <Button
            as={Link}
            to="/register"
            mt={8}
            size="lg"
            bg="white"
            color="purple.600"
            borderRadius="full"
            px={10}
            rightIcon={<FiArrowRight />}
            _hover={{
              bg: "purple.50",
              transform: "translateY(-2px)",
            }}
          >
            Start Preparing
          </Button>
        </Box>
      </Box>

      {/* ================= FOOTER ================= */}

      <Box
        bg="gray.900"
        color="white"
        py={8}
        px={6}
        textAlign="center"
      >
        <Heading
          size="md"
          color="purple.300"
        >
          AI Placement Coach
        </Heading>

        <Text
          mt={2}
          fontSize="sm"
          color="gray.500"
        >
          Learn • Practice • Get Placed
        </Text>

        <Text
          mt={5}
          fontSize="xs"
          color="gray.600"
        >
          © 2026 AI Placement Coach. All rights reserved.
        </Text>
      </Box>
    </Box>
  );
};

export default Home;