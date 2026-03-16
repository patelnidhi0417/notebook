import { useState } from "react";


const Notebook = () => {
  const [Heading, setHeading] = useState('');
  const [Notes, setNotes] = useState('');
  const [Tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Heading.trim() && Notes.trim()) {
      const newTask = {
        id: Date.now(),
        heading: Heading,
        notes: Notes
      };
      setTasks([...Tasks, newTask]);
      setHeading('');
      setNotes('');
    }
  };

  return (
    <>
      <section className="min-h-screen bg-gray-100 flex flex-col lg:flex-row items-center justify-center p-4 md:p-8">
        {/* add task */}
        <div className="w-full lg:w-1/2 flex items-center justify-center mb-8 lg:mb-0">
          <form 
            className="flex flex-col gap-4 w-full max-w-md bg-gray-50 shadow-2xl shadow-pink-400 items-center h-auto justify-center rounded-3xl font-bold p-6" 
            onSubmit={handleSubmit}
          >

            <h1 className="text-3xl md:text-4xl bg-pink-600 h-16 md:h-20 w-full text-white items-center justify-center flex rounded-t-3xl">
              Create your note 
            </h1>
            <input 
              type="text"   
              className="bg-gray-300 px-4 py-3 outline-none text-black rounded-lg w-full focus:ring-2 focus:ring-pink-500" 
              placeholder="heading....."  
              value={Heading} 
              onChange={(e) => setHeading(e.target.value)} 
            />
            <textarea 
              cols="30" 
              rows="5"  
              className="bg-gray-300 px-4 py-3 outline-none rounded-lg w-full focus:ring-2 focus:ring-pink-500" 
              placeholder="topic......" 
              value={Notes} 
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>

            <input 
              type="submit"  
              className="px-6 active:scale-95 bg-pink-600 text-white focus:ring-2 h-14 w-40 flex items-center rounded-2xl cursor-pointer transition-transform hover:bg-pink-700"  
              value="Add Note"
            />
          </form>
        </div>

        {/* create note */}
        <div className="w-full lg:w-1/2 h-auto lg:min-h-screen border-l-0 lg:border-l-4 border-black p-4 md:p-10">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center lg:text-left">Your Notes</h1>
          
          {Tasks.length === 0 ? (
            <p className="text-gray-500 text-center">No notes yet. Create your first note!</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
              {Tasks.map((task) => (
                <div 
                  key={task.id} 
                  className="w-full bg-white shadow-xl shadow-pink-300 rounded-3xl p-4 mb-4"
                >
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">📌</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-pink-600 mb-2 text-center">{task.heading}</h3>
                  <p className="text-gray-700 text-center">{task.notes}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Notebook;

