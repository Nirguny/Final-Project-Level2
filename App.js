import React,{useState} from 'react';
import './App.css';

const App = ()=>{
  const persons = [
    {id:1,name:'Nirgun1',age:12,email:'nirgun@gmail.com'},
    {id:2,name:'Nirgun2',age:12,email:'nirgun@gmail.com'},
    {id:3,name:'Nirgun3',age:12,email:'nirgun@gmail.com'},
    {id:4,name:'Nirgun4',age:12,email:'nirgun@gmail.com'}
  ];

  const [selectedPerson,setSelectedPerson] = useState(null);

  const handleSelectPerson = (person) =>{
    setSelectedPerson(person);
  };

  return(
    <div className="app">
      <h1>Person List</h1>
      <PersonList persons={persons} onSelectPerson ={handleSelectPerson}/>

      {selectedPerson && <PersonDetail person={selectedPerson}/>}
    </div>
  );
};

const PersonList = ({persons,onSelectPerson})=>{
  return(
    <div className="person-list">
      {persons.map(person=>(
        <div key={person.id} className="person-item" onClick={()=>
          onSelectPerson(person)}>
            {person.name}
        </div>
      ))}
    </div>
  );
};


const PersonDetail = ({person}) =>{
  return(
    <div className="person-detail">
      <h2>{person.name}</h2>
      <p><strong>Age:</strong>{person.age}</p>
      <p><strong>Email:</strong>{person.email}</p>
    </div>
  );
};


export default App;
