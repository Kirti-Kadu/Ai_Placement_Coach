import React, { useState } from "react";

import {
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  Flex,
  Text,
  Heading,
  Icon,
  useToast,
} from "@chakra-ui/react";

import {
  FiMail,
  FiLock,
  FiArrowRight,
  FiCpu,
} from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();

const handleLogin = async () => {
  if (!email || !password) {
    toast({
      title: "Missing Fields",
      description: "Please fill in both email and password.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    toast({
      title: "Invalid Email",
      description: "Please enter a valid email address.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  try {
    setLoading(true);

    const res = await axios.post(
      "http://localhost:3008/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem("token", res.data.token);

    toast({
      title: "Login Successful 🎉",
      description: "Welcome back to AI Placement Coach.",
      status: "success",
      duration: 2500,
      isClosable: true,
      position: "top-right",
    });

    setTimeout(() => {
      navigate("/dashboard");
    }, 700);

  } catch (error) {

    toast({
      title: "Login Failed",
      description:
        error.response?.data?.message ||
        "Invalid email or password.",
      status: "error",
      duration: 3500,
      isClosable: true,
      position: "top-right",
    });

  } finally {
    setLoading(false);
  }
};

  return (
  
<Box
    minH="100vh"
    bg="gray.50"
>

<Flex
minH="100vh"
>

{/* LEFT PANEL */}

<Flex
flex="1"
display={{
    base:"none",
    lg:"flex"
}}
bgGradient="linear(to-br,#4F46E5,#6366F1)"
color="white"
justify="center"
align="center"
p={14}
direction="column"
>

<Flex
w="90px"
h="90px"
borderRadius="22px"
bg="whiteAlpha.300"
justify="center"
align="center"
mb={8}
>

<Icon
as={FiCpu}
boxSize={10}
/>

</Flex>

<Heading
size="2xl"
textAlign="center"
>
AI Placement Coach
</Heading>

<Text
mt={6}
fontSize="lg"
textAlign="center"
maxW="450px"
opacity={0.9}
>
Prepare smarter with AI generated roadmaps,
subject management and placement tracking.
</Text>

</Flex>

{/* RIGHT PANEL */}

<Flex
flex="1"
justify="center"
align="center"
p={{
base:6,
md:12
}}
>

<Box
bg="white"
w="100%"
maxW="470px"
borderRadius="24px"
boxShadow="0 10px 25px rgba(15,23,42,.06)"
p={10}
>

<Heading
size="xl"
mb={2}
>
Welcome Back 👋
</Heading>

<Text
color="gray.500"
mb={8}
>
Sign in to continue your placement journey.
</Text>

<FormControl mb={5}>

<FormLabel>
Email Address
</FormLabel>

<Input
  type="email"
  placeholder="Enter your email"
  value={email}
  size="lg"
  onChange={(e) => setEmail(e.target.value)}
/>

</FormControl>

<FormControl>

<FormLabel>
Password
</FormLabel>


<Input
  type="password"
  placeholder="Enter your password"
  value={password}
  size="lg"
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  }}
  onChange={(e) => setPassword(e.target.value)}
/>


</FormControl>
        

        <Button
  mt={8}
  w="100%"
  size="lg"
  bg="#4F46E5"
  color="white"
  isLoading={loading}
  loadingText="Signing In..."
  // leftIcon={<FiArrowRight />}
  _hover={{
    bg: "#4338CA",
    transform: "translateY(-2px)",
  }}
  transition="0.25s"
  onClick={handleLogin}
>
  {/* <Icon as={FiArrowRight} mr={2} /> */}
  Sign In
</Button>

<Flex
  justify="center"
  mt={8}
  gap={2}
>
  <Text color="gray.600">
    Don't have an account?
  </Text>

  <Button
    as={Link}
    to="/register"
    variant="link"
    color="#4F46E5"
    fontWeight="600"
  >
    Create Account
  </Button>
</Flex>

<Box
  mt={10}
  pt={6}
  borderTop="1px solid"
  borderColor="gray.100"
>
  <Text
    textAlign="center"
    color="gray.500"
    fontSize="sm"
  >
    Secure login for your AI Placement Coach account.
  </Text>
</Box>

</Box>

</Flex>

</Flex>

</Box>
  );
};

export default Login;