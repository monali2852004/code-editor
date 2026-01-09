import { Box, Button, Text,  useToast  } from "@chakra-ui/react";
import { executeCode } from "../api";
import { use, useState } from "react";

const Output = ({ editorRef,language}) => {
  const toast = useToast();
  const [Output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const[isError,setIsError]= useState (false);
    const runCode = async() => {
        
        const sourceCode = editorRef.current.getValue();
        if(!sourceCode) return;

        try {
            setIsLoading(true);
            const {run:result} = await executeCode(language, sourceCode);
            setOutput(result.output.split('\n'));
            result.stderr ? setIsError (true) : setIsError (false);
        }
        catch (error) {
          console.error( error);
          toast({
            title: "An error occurred.",
            status: "error",
            duration: 6000,
            description:  error.message ||"Unable to run code.",

        })
        }finally {
            setIsLoading(false);
          }
            
        }
    

  return (
    <Box w="50%">
      <Text mb={2} fontSize="lg">
        Output
      </Text>

      <Button variant="outline" colorScheme="green" mb={4}
        isLoading={isLoading}
        onClick={runCode} > Run Code
      </Button>

      <Box
        height="75vh"
        p={2}
        color={isError ? "red.400" : ""}
        border="1px solid"
        borderRadius={4}
        borderColor={
          isError ? "red.500" : "#333"
        }
      >
        {Output ? 
        Output.map((line, i) => 
          <Text key={i} >{line}
          </Text>
        )
         : 'click on "Run Code" to see output here'}
      </Box>
    </Box>
  );
};

export default Output;   
