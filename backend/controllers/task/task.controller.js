import Task from "../../models/Task.js";

export const createTask = async (req, res) => {
    
    try {
        const { title, description } = req.body;

        if(!title || !description){
            return res.status(400).json({ message: 'Title and description are required' });
        }

        const task = await Task.create({
            title,
            description,
            userId: req.user.userId
        })

        res.status(201).json({message: "Task created successfully", task : task});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getTasks = async (req, res) => {
    try {
        const filter = req.user.role === 'admin' ? {} : { userId: req.user.userId };

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.json({ tasks });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        if(
            req.user.role !== 'admin' && task.userId.toString() !== req.user.userId
        ){
            return res.status(403).json({ message: 'Forbidden' });
        }

        const { title, description } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { title, description },
            { new: true }
        );

        res.json({ message: 'Task updated successfully', task: updatedTask });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        if(
            req.user.role !== 'admin' && task.userId.toString() !== req.user.userId
        ){
            return res.status(403).json({ message: 'Forbidden' });
        }
        await Task.findByIdAndDelete(id);
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
