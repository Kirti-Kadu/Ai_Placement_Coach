import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Box,
  Button,
  Flex,
  Text,
  Heading,
  Input,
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
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiFolder,
  FiPlus,
} from "react-icons/fi";

import axios from "axios";
import { Link } from "react-router-dom";
import { getConfig } from "../utils/config";

const Subjects = () => {
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [subjects, setSubjects] = useState([]);
  const toast = useToast();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

const [selectedSubjectId, setSelectedSubjectId] =
  useState(null);

const cancelRef = useRef();

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:3008/api/subjects/all",
        getConfig(),
      );

      setSubjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  

  const handleAddSubject = async () => {
  if (subject.trim() === "") {
    toast({
      title: "Subject name is required",
      description: "Please enter a subject name.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  try {
    await axios.post(
      "http://localhost:3008/api/subjects/new",
      {
        name: subject,
      },
      getConfig()
    );

    fetchSubjects();

    setSubject("");

    toast({
      title: "Subject Added",
      description: "New subject added successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  } catch (error) {
    console.log(error);

    toast({
      title: "Failed",
      description: "Unable to add subject.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  }
};


  const editSubject = async (id) => {
  try {
    await axios.put(
      `http://localhost:3008/api/subjects/${id}`,
      {
        name: subject,
      },
      getConfig()
    );

    setSubject("");
    setEditingId(null);

    fetchSubjects();

    toast({
      title: "Subject Updated",
      description: "Subject updated successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  } catch (err) {
    console.log(err);

    toast({
      title: "Update Failed",
      description: "Unable to update subject.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  }
};

const deleteSubject = async (id) => {
  try {
    await axios.delete(
      `http://localhost:3008/api/subjects/${id}`,
      getConfig()
    );

    fetchSubjects();

    toast({
      title: "Subject Deleted",
      description: "Subject deleted successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  } catch (error) {
    console.log(error);

    toast({
      title: "Delete Failed",
      description: "Unable to delete subject.",
      status: "error",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
  }
};


  let filteredSubjects = [];
  filteredSubjects = subjects.filter((sub) =>
    sub.name.toLowerCase().includes(search.toLowerCase()),
  );

const SubjectCard = ({ subject }) => {
  return (
    <Box
      bg="white"
      borderRadius="18px"
      boxShadow="0 10px 25px rgba(15,23,42,.06)"
      border="1px solid"
      borderColor="gray.100"
      p={6}
      w="300px"
      transition=".25s"
      _hover={{
        transform: "translateY(-6px)",
        boxShadow: "0 18px 40px rgba(15,23,42,.12)",
      }}
    >
      <Flex justify="space-between" align="center">

        <Flex align="center" gap={3}>

          <Flex
            w="52px"
            h="52px"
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
              {subject.name}
            </Heading>

            <Text
              color="gray.500"
              fontSize="sm"
            >
              Subject
            </Text>
          </Box>

        </Flex>

        <Badge
          colorScheme="green"
          borderRadius="full"
          px={3}
        >
          Active
        </Badge>

      </Flex>

      <Box mt={6}>
        <Text
          color="gray.500"
          fontSize="sm"
        >
          Tasks
        </Text>

        <Heading size="lg">
          0
        </Heading>
      </Box>

      <Flex
        direction="column"
        gap={3}
        mt={8}
      >
        <Button
          bg="#EEF2FF"
          color="#4F46E5"
          leftIcon={<FiEdit2 />}
          borderRadius="12px"
          _hover={{
            bg:"#E0E7FF"
          }}
          onClick={()=>{
            setSubject(subject.name);
            setEditingId(subject._id);
          }}
        >
          Edit Subject
        </Button>

        <Button
          as={Link}
          to={`/tasks/${subject._id}`}
          colorScheme="linkedin"
          leftIcon={<FiFolder />}
          borderRadius="12px"
        >
          View Tasks
        </Button>

        <Button
          colorScheme="red"
variant="ghost"
borderRadius="12px"
_hover={{
bg:"red.50"
}}
          onClick={() => {
  setSelectedSubjectId(subject._id);
  setIsDeleteOpen(true);
}}
        >
          Delete Subject
        </Button>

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
        Delete Subject
      </AlertDialogHeader>

      <AlertDialogBody>
        Are you sure you want to delete this
        subject?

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
          onClick={() =>
            setIsDeleteOpen(false)
          }
        >
          Cancel
        </Button>

        <Button
          colorScheme="red"
          ml={3}
          onClick={() => {
            deleteSubject(selectedSubjectId);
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
      color="white"
      borderRadius="24px"
      p={{ base: 8, md: 12 }}
      mb={10}
      boxShadow="xl"
    >
      <Heading size="2xl">
        📚 Subjects
      </Heading>

      <Text
        mt={3}
        opacity={0.9}
        fontSize="lg"
      >
        Organize your learning journey and manage every subject from one place.
      </Text>

      <Badge
        mt={5}
        colorScheme="whiteAlpha"
        px={4}
        py={2}
        borderRadius="full"
      >
        {subjects.length} Subjects Added
      </Badge>
    </Box>

    {/* INPUT SECTION */}

    <Flex
      gap={6}
      mb={10}
      wrap="wrap"
      align="stretch"
    >
      {/* ADD SUBJECT */}

      <Box
        flex="1"
        minW="320px"
        bg="white"
        p={8}
        borderRadius="18px"
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Heading
          size="md"
          mb={5}
        >
          {editingId ? "Update Subject" : "Add Subject"}
        </Heading>

        <Input
          placeholder="Enter subject name..."
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          size="lg"
          mb={5}
          focusBorderColor="indigo.500"
        />

        <Button
          bg="#4F46E5"
          color="white"
          leftIcon={<FiPlus />}
          w="full"
          size="lg"
          _hover={{
            bg: "#4338CA",
          }}
          onClick={() =>
            editingId
              ? editSubject(editingId)
              : handleAddSubject()
          }
        >
          {editingId
            ? "Update Subject"
            : "Add Subject"}
        </Button>
      </Box>

      {/* SEARCH */}

      <Box
        flex="1"
        minW="320px"
        bg="white"
        p={8}
        borderRadius="18px"
        boxShadow="0 10px 25px rgba(15,23,42,.06)"
      >
        <Heading
          size="md"
          mb={5}
        >
          Search Subjects
        </Heading>

        <Input
          placeholder="Search subject..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          size="lg"
          focusBorderColor="indigo.500"
        />

        <Text
          mt={6}
          color="gray.500"
        >
          Showing{" "}
          <b>{filteredSubjects.length}</b> of{" "}
          <b>{subjects.length}</b> subjects
        </Text>
      </Box>
    </Flex>

    {/* SUBJECT GRID */}

    <Heading
      size="lg"
      mb={6}
    >
      Your Subjects
    </Heading>

    <Flex
      wrap="wrap"
      gap={6}
    >
      {subjects.length === 0 ? (
        <Box
          w="100%"
          bg="white"
          borderRadius="20px"
          p={16}
          textAlign="center"
          boxShadow="0 10px 25px rgba(15,23,42,.06)"
        >
          <Icon
            as={FiBookOpen}
            boxSize={16}
            color="gray.300"
          />

          <Heading
            size="md"
            mt={5}
          >
            No Subjects Yet
          </Heading>

          <Text
            color="gray.500"
            mt={2}
          >
            Add your first subject to begin your
            placement preparation.
          </Text>
        </Box>
      ) : filteredSubjects.length === 0 ? (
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
            boxSize={14}
            color="gray.300"
          />

          <Heading
            size="md"
            mt={5}
          >
            No Matching Subjects
          </Heading>

          <Text
            mt={2}
            color="gray.500"
          >
            Try another search keyword.
          </Text>
        </Box>
      ) : (
        filteredSubjects.map((subject) => (
          <SubjectCard
            key={subject._id}
            subject={subject}
          />
        ))
      )}
    </Flex>
  </Box>
  );
};

export default Subjects;
