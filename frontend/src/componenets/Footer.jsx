import { Box, Flex ,Text, VStack } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box
      bg="gray.800"
      color="white"
      py={6}
      textAlign="center"
      mt={10}
    >
      <Flex direction={'column'} spacing={2}>
        <Text fontSize="xl" fontWeight="bold">
          AI Study Planner
        </Text>

        <Text fontSize="sm">
          Built using React, Node.js, Express and MongoDB.
        </Text>

        <Text fontSize="xs" color="gray.400">
          © {new Date().getFullYear()} AI Study Planner. All rights reserved.
        </Text>
      </Flex>
    </Box>
  );
}

export default Footer;