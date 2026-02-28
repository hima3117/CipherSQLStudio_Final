
import Editor from "@monaco-editor/react";

export default function({setQuery}){

 return(
  <Editor
   height="200px"
   defaultLanguage="sql"
   onChange={setQuery}
  />
 )

}
