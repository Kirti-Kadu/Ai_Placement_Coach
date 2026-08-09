import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <Box
      maxW="450px"
      mx="auto"
      mt="20"
      p="8"
      borderWidth="1px"
      borderRadius="lg"
      textAlign="center"
    >
      <Heading mb="5">Logout</Heading>

      <Text mb="8">
        Are you sure you want to logout?
      </Text>

      <Button
        colorScheme="red"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Box>
  );
};

export default Logout;