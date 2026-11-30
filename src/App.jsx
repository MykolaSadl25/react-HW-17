import { useState,useEffect } from "react";
import ContactList from "./components/ContactList/ContactList";
import Form from "./components/Form/Form";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState(() => {
  const savedData = localStorage.getItem("contacts");

  return savedData
    ? JSON.parse(savedData)
    : [
        { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
        { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
        { id: "id-3", name: "Eden Clements", number: "645-17-79" },
        { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
      ];
});

  const [filter, setFilter] = useState("");
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");

 useEffect(() => {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}, [contacts]);

  const handleSubmit = (evt) => {
    evt.preventDefault();
    const data = {
      id: String(Date.now()),
      name:name,
      number:number,
    };
    setContacts(prev=>[...prev,data])
    setName("")
    setNumber("")
  };

  const handleInput = (evt) => {
    const { name, value } = evt.target;
    if(name==="name"){
      setName(value)
    }
    else if(name==="number"){
      setNumber(value)
    }
  };

  const handleFilterInput = (evt) => {
    setFilter(evt.target.value)
  };

  const handleDelete = (id) => {
    setContacts(prev=> prev.filter(user=>user.id !== id))
  };

  const filteredContacts = contacts.filter((user) =>
      user.name.toLowerCase().includes(filter.toLowerCase()),
    );
  return (
    <>
      <Form
        name={name}
        number={number}
        onSubmit={handleSubmit}
        onInput={handleInput}
      />

      <ContactList
        data={filteredContacts}
        filter={filter}
        onTyping={handleFilterInput}
        onDel={handleDelete}
      />
    </>
  );
}

export default App;
