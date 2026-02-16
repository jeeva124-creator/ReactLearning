import React, { useState } from "react";
import Shop from "./shop";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

function Content() {
  let [items, setitem] = useState([
    { id: 1, lable: "Html & css", checked: true },
    { id: 2, lable: "JavaScrept", checked: true },
    { id: 3, lable: "React js", checked: false },
  ]);
     let [isediting, setisisediting] = useState(false);
    let [currentElid,setcurrentElid]=useState(null)
    let [newitem, setnewitem] = useState("");

  let handleChecked = (id) => {
    let newListitems = items.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });
    setitem(newListitems);
  };


let handleAddorSaveItem = () => {
  if (isediting) {
    let newListitems = items.map((item) => {
      return item.id === currentElid
        ? { ...item, lable: newitem }
        : item;
    });

    setitem(newListitems);
    setnewitem("");
    setcurrentElid(null);
    setisisediting(false);  // FIXED
  } else {
    setitem([
      ...items,
      { id: items.length + 1, lable: newitem, checked: false },
    ]);
    setnewitem("");
  }
};

  let handleDelete = (id) => {
    let newItem = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });
    console.log(newItem);

    setitem(newItem);
  };

let handleupdate = (id) => {
  let listItem = items.find((item) => item.id === id);
  setnewitem(listItem.lable);
  setisisediting(true);
  setcurrentElid(id);
};


  return (
    <main>
      <div>
        <input
          type="text"
          value={newitem}
          placeholder="Add new item"
          onChange={(e) => {
            setnewitem(e.target.value);
          }}
        />
        <button onClick={handleAddorSaveItem}>
          {isediting ? "save" : "Add"}
        </button>
      </div>

     <ul>
  {items.map((item) => {
    return (
      <li key={item.id}>
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => handleChecked(item.id)}
        />
        <label>{item.lable}</label>

        <FaEdit 
          role="button"
          tabIndex={0}
          onClick={() => handleupdate(item.id)}
        />

        <FaRegTrashAlt
          role="button"
          tabIndex={0}
          onClick={() => handleDelete(item.id)}
        />
      </li>
    );
  })}
</ul>

    </main>
  );
}

export default Content;
