import { useState, useEffect, useRef } from "react";

import {
  Box,
  Button,
  Flex,
  Text,
  Heading,
  Input,
  Select,
  Icon,
  Badge,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from "@chakra-ui/react";


import {
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiCalendar,
  FiFlag,
  FiPlus,
} from "react-icons/fi";


import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { getConfig } from "../utils/config";

const Tasks = () => {
  const params = useParams();
  console.log(params.id);

  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const [task, setTask] = useState({
    title: "",
    priority: "",
    deadline: "",
  });

  const [tasks, setTasks] = useState([]);

  const toast = useToast();

const [isDeleteOpen, setIsDeleteOpen] = useState(false);

const [selectedTaskId, setSelectedTaskId] = useState(null);

const cancelRef = useRef();

  useEffect(() => {
    fetchTasks();
  }, [params.id]);

  const fetchTasks = async () => {
  try {
    const res = await axios.get(
      `http://localhost:3008/api/tasks/${params.id}`,
      getConfig(),
    );

    setTasks(res.data);
  } catch (error) {
  console.log(error.response);
  console.log(error.response?.status);
  console.log(error.response?.data);
}
};

  const handleAddTask = async () => {
  if (
    task.title.trim() === "" ||
    task.priority.trim() === "" ||
    task.deadline.trim() === ""
  ) {
    toast({
      title: "Fill all fields",
      description: "Please complete every field.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  try {
    await axios.post(
      "http://localhost:3008/api/tasks",
      {
        ...task,
        subjectId: params.id,
      },
      getConfig()
    );

    setTask({
      title: "",
      priority: "",
      deadline: "",
    });

    fetchTasks();

    toast({
      title: "Task Added",
      description: "New task created successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  } catch (error) {

    console.log(error);

    toast({
      title: "Failed",
      description: "Unable to add task.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  }
};


  const updateTask = async () => {
  try {

    await axios.put(
      `http://localhost:3008/api/tasks/${editingTask}/edit`,
      task,
      getConfig()
    );

    setTask({
      title: "",
      priority: "",
      deadline: "",
    });

    setEditingTask(null);

    fetchTasks();

    toast({
      title: "Task Updated",
      description: "Task updated successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  } catch (error) {

    console.log(error);

    toast({
      title: "Update Failed",
      description: "Unable to update task.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  }
};


  const deleteTask = async (id) => {
  try {

    await axios.delete(
      `http://localhost:3008/api/tasks/${id}`,
      getConfig()
    );

    fetchTasks();

    toast({
      title: "Task Deleted",
      description: "Task removed successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  } catch (error) {

    console.log(error);

    toast({
      title: "Delete Failed",
      description: "Unable to delete task.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });

  }
};

const toggleComplete = async (id) => {
  await axios.put(
    `http://localhost:3008/api/tasks/${id}`,
    {},           // empty body
    getConfig()   // headers
  );

  fetchTasks();
};

  const TaskCard = ({ task }) => {
  return (
    <Box
      bg="white"
      borderRadius="18px"
      border="1px solid"
      borderColor="gray.100"
      p={6}
      w="320px"
      boxShadow="0 10px 25px rgba(15,23,42,.06)"
      transition=".25s"
      _hover={{
        transform: "translateY(-6px)",
        boxShadow: "0 18px 40px rgba(15,23,42,.12)",
      }}
    >
      {/* Header */}

      <Flex justify="space-between" align="center">

        <Flex align="center" gap={3}>

          <Flex
            w="50px"
            h="50px"
            borderRadius="14px"
            bg="#EEF2FF"
            justify="center"
            align="center"
          >
            <Icon
              as={FiBookOpen}
              color="#4F46E5"
              boxSize={6}
            />
          </Flex>

          <Box>

            <Heading size="md">
              {task.title}
            </Heading>

            <Text
              color="gray.500"
              fontSize="sm"
            >
              Study Task
            </Text>

          </Box>

        </Flex>

        <Badge
          colorScheme={
            task.completed
              ? "green"
              : "orange"
          }
          borderRadius="full"
          px={3}
        >
          {task.completed
            ? "Completed"
            : "Pending"}
        </Badge>

      </Flex>

      {/* Priority */}

      <Flex
        mt={6}
        justify="space-between"
        align="center"
      >

        <Flex
          align="center"
          gap={2}
        >
          <Icon
            as={FiFlag}
            color={
              task.priority === "High"
                ? "red"
                : task.priority === "Medium"
                ? "orange"
                : "green"
            }
          />

          <Text
            color="gray.600"
          >
            {task.priority} Priority
          </Text>
        </Flex>

        <Badge
          colorScheme={
            task.priority === "High"
              ? "red"
              : task.priority === "Medium"
              ? "orange"
              : "green"
          }
        >
          {task.priority}
        </Badge>

      </Flex>

      {/* Deadline */}

      <Flex
        mt={4}
        align="center"
        gap={2}
      >
        <Icon
          as={FiCalendar}
          color="gray.500"
        />

        <Text color="gray.600">
          {task.deadline}
        </Text>
      </Flex>

      {/* Buttons */}

      <Flex
        direction="column"
        gap={3}
        mt={8}
      >

        <Button
          colorScheme={
            task.completed
              ? "green"
              : "blue"
          }
          leftIcon={<FiCheckCircle />}
          borderRadius="12px"
          onClick={() =>
            toggleComplete(task._id)
          }
        >
          {task.completed
            ? "Completed"
            : "Mark Complete"}
        </Button>

        <Button
          bg="#EEF2FF"
          color="#4F46E5"
          leftIcon={<FiEdit2 />}
          borderRadius="12px"
          _hover={{
            bg: "#E0E7FF",
          }}
          onClick={() => {
            setTask({
              title: task.title,
              priority: task.priority,
              deadline: task.deadline,
            });

            setEditingTask(task._id);
          }}
        >
          Edit Task
        </Button>

        <Button
          variant="outline"
          colorScheme="red"
          leftIcon={<FiTrash2 />}
          borderRadius="12px"
          onClick={() => {
  setSelectedTaskId(task._id);
  setIsDeleteOpen(true);
}}
        >
          Delete Task
        </Button>

      </Flex>

    </Box>
  );
};
  const filteredTasks =
    search.trim() === ""
      ? tasks
      : tasks.filter((task) =>
          task.title.toLowerCase().includes(search.toLowerCase()),
        );

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
  <Box
    bg="gray.50"
    minH="100vh"
    px={{ base: 5, md: 10 }}
    py={10}
  >
    {/* ================= HERO ================= */}

    <Box
      bgGradient="linear(to-r,#4F46E5,#6366F1)"
      borderRadius="24px"
      color="white"
      p={{ base: 8, md: 12 }}
      mb={10}
      boxShadow="xl"
    >
      <Heading size="2xl">
        📋 Task Manager
      </Heading>

      <Text
        mt={3}
        opacity={0.9}
        fontSize="lg"
      >
        Organize, track and complete your study tasks efficiently.
      </Text>

      <Badge
        mt={5}
        px={4}
        py={2}
        borderRadius="full"
        colorScheme="whiteAlpha"
      >
        Subject ID : {params.id}
      </Badge>
    </Box>

    {/* ================= STATS ================= */}

    <Flex
      gap={6}
      wrap="wrap"
      mb={10}
    >
      <Box
        flex="1"
        minW="220px"
        bg="white"
        borderRadius="18px"
        p={6}
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Text color="gray.500">
          Total Tasks
        </Text>

        <Heading
          mt={2}
          color="#4F46E5"
        >
          {tasks.length}
        </Heading>
      </Box>

      <Box
        flex="1"
        minW="220px"
        bg="white"
        borderRadius="18px"
        p={6}
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Text color="gray.500">
          Completed
        </Text>

        <Heading
          mt={2}
          color="green.500"
        >
          {completedTasks}
        </Heading>
      </Box>

      <Box
        flex="1"
        minW="220px"
        bg="white"
        borderRadius="18px"
        p={6}
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Text color="gray.500">
          Pending
        </Text>

        <Heading
          mt={2}
          color="orange.500"
        >
          {pendingTasks}
        </Heading>
      </Box>
    </Flex>

    {/* ================= PANELS ================= */}

    <Flex
      gap={6}
      wrap="wrap"
      mb={10}
      align="stretch"
    >
      {/* ADD / UPDATE */}

      <Box
        flex="1"
        minW="330px"
        bg="white"
        borderRadius="18px"
        p={8}
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Heading
          size="md"
          mb={6}
        >
          {editingTask
            ? "Update Task"
            : "Add New Task"}
        </Heading>

        <Input
          placeholder="Task title..."
          value={task.title}
          mb={4}
          size="lg"
          onChange={(e) =>
            setTask({
              ...task,
              title: e.target.value,
            })
          }
        />

        <Select
          value={task.priority}
          mb={4}
          size="lg"
          onChange={(e) =>
            setTask({
              ...task,
              priority: e.target.value,
            })
          }
        >
          <option value="">
            Select Priority
          </option>

          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </Select>

        <Input
          type="date"
          value={task.deadline}
          mb={6}
          size="lg"
          onChange={(e) =>
            setTask({
              ...task,
              deadline: e.target.value,
            })
          }
        />

        <Button
          bg="#4F46E5"
          color="white"
          leftIcon={<FiPlus />}
          size="lg"
          w="full"
          _hover={{
            bg: "#4338CA",
          }}
          onClick={() =>
            editingTask
              ? updateTask()
              : handleAddTask()
          }
        >
          {editingTask
            ? "Update Task"
            : "Add Task"}
        </Button>
      </Box>

      {/* SEARCH */}

      <Box
        flex="1"
        minW="330px"
        bg="white"
        borderRadius="18px"
        p={8}
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Heading
          size="md"
          mb={6}
        >
          Search Tasks
        </Heading>

        <Input
          placeholder="Search task..."
          size="lg"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <Text
          mt={6}
          color="gray.500"
        >
          Showing{" "}
          <b>{filteredTasks.length}</b> of{" "}
          <b>{tasks.length}</b> tasks
        </Text>
      </Box>
    </Flex>

    {/* ================= TASK LIST ================= */}

<Heading
  size="lg"
  mb={6}
>
  Your Tasks
</Heading>

<Flex
  wrap="wrap"
  gap={6}
  justify={{
    base: "center",
    lg: "flex-start",
  }}
>
  {filteredTasks.length === 0 ? (
    <Box
      w="100%"
      bg="white"
      borderRadius="20px"
      p={16}
      textAlign="center"
      boxShadow="0 10px 25px rgba(15,23,42,.06)"
    >
      <Icon
        as={FiSearch}
        boxSize={16}
        color="gray.300"
      />

      <Heading
        size="md"
        mt={6}
      >
        No Tasks Found
      </Heading>

      <Text
        color="gray.500"
        mt={3}
      >
        Create your first task or try another
        search keyword.
      </Text>
    </Box>
  ) : (
    filteredTasks.map((task) => (
      <TaskCard
        key={task._id}
        task={task}
      />
    ))
  )}
</Flex>
<AlertDialog
  isOpen={isDeleteOpen}
  leastDestructiveRef={cancelRef}
  onClose={() => setIsDeleteOpen(false)}
>
  <AlertDialogOverlay>

    <AlertDialogContent
      borderRadius="20px"
    >

      <AlertDialogHeader
        fontSize="lg"
        fontWeight="bold"
      >
        Delete Task
      </AlertDialogHeader>

      <AlertDialogBody>
        Are you sure you want to delete this task?

        <Text
          mt={3}
          color="gray.500"
          fontSize="sm"
        >
          This action cannot be undone.
        </Text>
      </AlertDialogBody>

      <AlertDialogFooter>

        <Button
          ref={cancelRef}
          onClick={() => setIsDeleteOpen(false)}
        >
          Cancel
        </Button>

        <Button
          colorScheme="red"
          ml={3}
          onClick={() => {
            deleteTask(selectedTaskId);
            setIsDeleteOpen(false);
          }}
        >
          Delete
        </Button>

      </AlertDialogFooter>

    </AlertDialogContent>

  </AlertDialogOverlay>
</AlertDialog>
</Box>
);
};
export default Tasks;
