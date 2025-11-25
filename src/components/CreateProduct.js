import React, { useState } from "react";
import { db } from "../firebaseConfig"; // ✅ Correct import for Firestore
import { collection, addDoc } from "firebase/firestore"; // ✅ Modular functions

const CreateProduct = () => {
  const [Id, setId] = useState("");
  const [Name, setName] = useState("");
  const [Qty, setQty] = useState("");
  const [Price, setPrice] = useState("");

  const saveProduct = async (e) => {
    e.preventDefault();
    //alert("Calling save...");

    try {
      const newProduct = { Id, Name, Qty, Price };
      // console.log(newProduct);

      await addDoc(collection(db, "products"), newProduct); // ✅ Correct usage

      setId("");
      setName("");
      setQty("");
      setPrice("");
      alert("Product saved successfully!");
    } catch (error) {
      console.error("Error adding product: ", error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1> Create Product</h1>
        </div>
        <div className="card-body">
          <form>
            <div className="form-group">
              <label htmlFor="pid">Product ID</label>
              <input
                type="text"
                className="form-control"
                id="Id"
                value={Id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter Product Id"
              />
            </div>

            <div className="form-group">
              <label htmlFor="pname">Product Name</label>
              <input
                type="text"
                className="form-control"
                id="Name"
                value={Name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Product Id"
              />
            </div>
            <div className="form-group">
              <label htmlFor="pid">Product Quantity</label>
              <input
                type="number"
                className="form-control"
                id="Qty"
                value={Qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="Enter Product Qty"
              />
            </div>
            <div className="form-group">
              <label htmlFor="pprice">Product Price</label>
              <input
                type="number"
                className="form-control"
                id="Price"
                value={Price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter Product price"
              />
            </div>

            <button
              type="submit"
              class="btn btn-primary m-3"
              onClick={(e) => saveProduct(e)}
            >
              Submit
            </button>
            <button type="btn" class="btn btn-danger m-3">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
