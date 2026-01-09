import { Box, HStack  } from "@chakra-ui/react";
import Editor from "@monaco-editor/react";
import { useState, useRef } from "react";
import LanguageSelector from "./LanguageSelector";
import { CODE_SNIPPETS } from "../constants";
import Output from "./output";

const CodeEditor = () => {
  const editorRef = useRef();
  const [value, setValue] = useState(CODE_SNIPPETS["javascript"]);
  const [language, setLanguage] = useState("javascript");

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (lang) => {
    setLanguage(lang);
    setValue(CODE_SNIPPETS[lang]);
  };

  return (
    <Box>
      <HStack spacing={4}>
        <Box w="50%">
          <LanguageSelector language={language} onSelect={onSelect} />

          <Editor
            height="75vh"
            theme="vs-dark"
            language={language}      
            onMount={onMount}
            value={value}        
            onChange={(value) => setValue(value)}
          />
        </Box>

        <Output  editorRef={editorRef} language={language}/>
      </HStack>
    </Box>
  );
};

export default CodeEditor;
