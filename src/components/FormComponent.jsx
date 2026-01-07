const FormComponent = ({ input, handleChange, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}className="w-96 mx-auto mt-20 p-6 bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4 text-center"> HOC Form</h1>

      <input type="text" value={input} onChange={handleChange} placeholder="Enter name" className="w-full border px-3 py-2 rounded mb-4"/>

      <button type="submit"className="w-full bg-blue-600 text-white py-2 rounded">Submit</button>
    </form>
  );
};

export default FormComponent;
