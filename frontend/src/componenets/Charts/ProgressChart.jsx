import React from "react";
import {
Box,
Flex,
Text,
Heading,
} from "@chakra-ui/react";

const ProgressChart = ({ completion = 0 }) => {
const progress = Math.min(
100,
Math.max(0, Number(completion) || 0)
);

return ( <Box w="100%"> <Flex
     direction="column"
     align="center"
     py={6}
   > <Box
       position="relative"
       w="220px"
       h="220px"
       borderRadius="full"
       bg="gray.100"
       display="flex"
       alignItems="center"
       justifyContent="center"
     >
<Box
position="absolute"
inset="0"
borderRadius="full"
bg={`conic-gradient(               #4F46E5 0% ${progress}%,               #E5E7EB ${progress}% 100%
            )`}
/>

```
      <Flex
        position="relative"
        w="150px"
        h="150px"
        borderRadius="full"
        bg="white"
        align="center"
        justify="center"
        direction="column"
        boxShadow="sm"
      >
        <Heading
          size="xl"
          color="#4F46E5"
        >
          {progress}%
        </Heading>

        <Text
          fontSize="sm"
          color="gray.500"
          mt={1}
        >
          Overall Progress
        </Text>
      </Flex>
    </Box>
  </Flex>

  <Box mt={5}>
    <Flex
      justify="space-between"
      mb={2}
    >
      <Text
        fontSize="sm"
        fontWeight="600"
        color="gray.600"
      >
        Placement Preparation
      </Text>

      <Text
        fontSize="sm"
        fontWeight="600"
        color="#4F46E5"
      >
        {progress}%
      </Text>
    </Flex>

    <Box
      h="10px"
      bg="gray.100"
      borderRadius="full"
      overflow="hidden"
    >
      <Box
        h="100%"
        w={`${progress}%`}
        bgGradient="linear(to-r, #4F46E5, #6366F1)"
        borderRadius="full"
        transition="width 0.5s ease"
      />
    </Box>
  </Box>

  <Text
    mt={5}
    textAlign="center"
    color="gray.500"
    fontSize="sm"
  >
    Keep completing your tasks to improve your placement
    preparation progress.
  </Text>
</Box>

);
};

export default ProgressChart;
