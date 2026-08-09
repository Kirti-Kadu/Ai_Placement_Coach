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
  FiUser,
  FiMail,
  FiLock,
  FiArrowRight,
  FiCpu,
} from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleRegister = async () => {
  if (
    !formData.name ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    toast({
      title: "Missing Fields",
      description: "Please fill in all the required fields.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.email)) {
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

  if (formData.password.length < 6) {
    toast({
      title: "Weak Password",
      description: "Password must be at least 6 characters long.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    toast({
      title: "Passwords Don't Match",
      description: "Please make sure both passwords are the same.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  try {
    setLoading(true);

    await axios.post(
      "http://localhost:3008/api/auth/register",
      {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }
    );

    toast({
      title: "Registration Successful 🎉",
      description: "Your account has been created successfully.",
      status: "success",
      duration: 2500,
      isClosable: true,
      position: "top-right",
    });

    setTimeout(() => {
      navigate("/login");
    }, 700);

  } catch (error) {

    toast({
      title: "Registration Failed",
      description:
        error.response?.data?.message ||
        "Unable to create your account.",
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
  <Flex minH="100vh">

    {/* LEFT PANEL */}

    <Flex
      flex="1"
      display={{ base: "none", lg: "flex" }}
      bgGradient="linear(to-br,#4F46E5,#6366F1)"
      color="white"
      justify="center"
      align="center"
      direction="column"
      p={14}
    >
      <Flex
        w="90px"
        h="90px"
        bg="whiteAlpha.300"
        borderRadius="22px"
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
        Join AI Placement Coach
      </Heading>

      <Text
        mt={6}
        textAlign="center"
        fontSize="lg"
        maxW="430px"
        opacity={0.9}
      >
        Organize subjects, manage tasks,
        generate AI roadmaps and prepare
        smarter for placements.
      </Text>
    </Flex>

    {/* RIGHT PANEL */}

    <Flex
      flex="1"
      justify="center"
      align="center"
      p={{ base: 6, md: 12 }}
    >
      <Box
        w="100%"
        maxW="500px"
        bg="white"
        borderRadius="24px"
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
        p={10}
      >
        <Heading
          size="xl"
          mb={2}
        >
          Create Account 🚀
        </Heading>

        <Text
          color="gray.500"
          mb={8}
        >
          Start your placement preparation today.
        </Text>

        <Flex
          direction="column"
          gap={5}
        >

          <FormControl>

            <FormLabel>
              Full Name
            </FormLabel>

            

              <Input
              size="lg"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    name:e.target.value
                  })
                }
              />


          </FormControl>

          <FormControl>

            <FormLabel>
              Email Address
            </FormLabel>

            

              <Input
                size="lg"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    email:e.target.value
                  })
                }
              />

            

          </FormControl>

          <FormControl>

            <FormLabel>
              Password
            </FormLabel>

            
              <Input
                size="lg"
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    password:e.target.value
                  })
                }
              />

            

          </FormControl>

          <FormControl>

            <FormLabel>
              Confirm Password
            </FormLabel>

            

              <Input
                size="lg"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onKeyDown={(e) => {
  if (e.key === "Enter") {
    handleRegister();
  }
}}
                onChange={(e)=>
                  setFormData({
                    ...formData,
                    confirmPassword:e.target.value
                  })
                }
              />

            

          </FormControl>

          <Button
  mt={3}
  w="100%"
  size="lg"
  bg="#4F46E5"
  color="white"
  leftIcon={<FiArrowRight />}
  isLoading={loading}
  loadingText="Creating Account..."
  _hover={{
    bg: "#4338CA",
    transform: "translateY(-2px)",
  }}
  transition="0.25s"
  onClick={handleRegister}
>
  Create Account
</Button>

<Flex
  justify="center"
  mt={6}
  gap={2}
>
  <Text color="gray.600">
    Already have an account?
  </Text>

  <Button
    as={Link}
    to="/login"
    variant="link"
    color="#4F46E5"
    fontWeight="600"
  >
    Sign In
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
    Create your account securely and start your AI-powered placement preparation journey.
  </Text>
</Box>

        </Flex>

      </Box>

    </Flex>

  </Flex>

</Box>
  );
};

export default Register;