import React from "react";
import {
Box,
Flex,
Text,
Heading,
} from "@chakra-ui/react";

const TaskPieChart = ({ completed = 0, pending = 0 }) => {
const total = completed + pending;

const completedPercentage =
total === 0 ? 0 : Math.round((completed / total) * 100);

const pendingPercentage =
total === 0 ? 0 : Math.round((pending / total) * 100);

return ( <Box w="100%"> <Flex
     justify="center"
     align="center"
     direction="column"
     py={6}
   >
<Box
w="190px"
h="190px"
borderRadius="full"
bg={
total === 0
? "gray.100"
: `conic-gradient(                   #10B981 0% ${completedPercentage}%,                   #F59E0B ${completedPercentage}% 100%
                )`
}
display="flex"
justifyContent="center"
alignItems="center"
> <Flex
         w="125px"
         h="125px"
         borderRadius="full"
         bg="white"
         justify="center"
         align="center"
         direction="column"
         boxShadow="sm"
       > <Heading size="lg">
{completedPercentage}% </Heading>

```
        <Text
          fontSize="sm"
          color="gray.500"
        >
          Completed
        </Text>
      </Flex>
    </Box>
  </Flex>

  <Flex
    justify="center"
    gap={8}
    mt={4}
    wrap="wrap"
  >
    <Flex align="center" gap={2}>
      <Box
        w="12px"
        h="12px"
        borderRadius="full"
        bg="green.400"
      />

      <Text color="gray.600">
        Completed: {completed}
      </Text>
    </Flex>

    <Flex align="center" gap={2}>
      <Box
        w="12px"
        h="12px"
        borderRadius="full"
        bg="orange.400"
      />

      <Text color="gray.600">
        Pending: {pending}
      </Text>
    </Flex>
  </Flex>

  {total === 0 && (
    <Text
      textAlign="center"
      color="gray.500"
      mt={5}
    >
      No tasks available yet.
    </Text>
  )}
</Box>

);
};

export default TaskPieChart;
