import React,{useState} from 'react'

function TextForm(props) {
const[text ,setText]=useState("");
const on=()=>{
  setText(text.toUpperCase());
  
}
const handleClear=()=>{
  setText('');
}
const handleLo=()=>{
  setText(text.toLowerCase());
}

const handleOnChange=(event)=>{
  setText(event.target.value);
}
const copyText=()=>{
  navigator.clipboard.writeText(text);
  alert("text copied to clipboard");
}
const pasteText=()=>{
  navigator.clipboard.readText().then(
    clipText=>setText(clipText)
  );
}

  return (
    <>
    <div className="container">
    <h1>{props.heading}</h1>
<div className="mb-3">
  <label htmlFor="exampleFormControlTextarea1" className="form-label">priti loves udit</label>
  <textarea className="form-control" id="exampleFormControlTextarea1" rows="15" value={text} 
        onChange={handleOnChange} ></textarea>
  
</div>
<button onClick={on} className='btn btn-primary'>Priti pussy</button>
<button onClick={handleClear} className='btn btn-danger mx-3'>Clear Text</button>
<button onClick={handleLo} className='btn btn-danger mx-3'>lowercas</button>
<button onClick={copyText} className='btn btn-danger mx-3'>Copy Text</button>
<button onClick={pasteText} className='btn btn-danger mx-3'>Paste Text</button>
</div>
<div className='container my-3'>
  <h2>your text summary</h2>
    <p>{text.split(" ").length} words and {text.length} characters</p>
     <p>{0.3 * text.split(" ").length} AVERAGE TIME TO READ A WORD</p>
     <h3> Preview </h3>
      <p>{text.length>0?text:"Enter something to preview it here"}</p>


</div>
</>
  )
}

export default TextForm