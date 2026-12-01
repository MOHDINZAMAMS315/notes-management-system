
const Note = require("../models/model");

// Create Note
exports.createNote = async (req, res) => {
    try {
        const { title, content, category } = req.body;

        // Validate title and content
        if (
            typeof title !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const allowedCategories = [
            "Personal",
            "Study",
            "Work",
            "Other"
        ];

        const selectedCategory = category || "Other";

        if (!allowedCategories.includes(selectedCategory)) {
            return res.status(400).json({
                message: "Invalid category"
            });
        }

        const note = await Note.create({
            title: title.trim(),
            content: content.trim(),
            category: selectedCategory,
            user: req.user.id
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {
        console.error("Create Note Error:", error);

        res.status(500).json({
            message: "Failed to create note"
        });
    }
};


// Get All Notes with Search and Category Filter
exports.getAllNotes = async (req, res) => {
    try {
        const { search, category } = req.query;

        const filter = {
            user: req.user.id
        };

        // Validate and apply category filter
        if (category) {
            const allowedCategories = [
                "Personal",
                "Study",
                "Work",
                "Other"
            ];

            if (!allowedCategories.includes(category)) {
                return res.status(400).json({
                    message: "Invalid category"
                });
            }

            filter.category = category;
        }

        // Apply search on title and content
        if (search && search.trim()) {
            const safeSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                {
                    title: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                },
                {
                    content: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                }
            ];
        }

        const notes = await Note.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: notes.length,
            notes
        });

    } catch (error) {
        console.error("Get All Notes Error:", error);

        res.status(500).json({
            message: "Failed to fetch notes"
        });
    }
};


// Get Single Note
exports.getSingleNote = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            note
        });

    } catch (error) {
        console.error("Get Single Note Error:", error);

        res.status(500).json({
            message: "Failed to fetch note"
        });
    }
};


// Update Note
exports.updateNote = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        const updateData = {};

        // Update title
        if (title !== undefined) {
            if (
                typeof title !== "string" ||
                !title.trim()
            ) {
                return res.status(400).json({
                    message: "Title cannot be empty"
                });
            }

            updateData.title = title.trim();
        }

        // Update content
        if (content !== undefined) {
            if (
                typeof content !== "string" ||
                !content.trim()
            ) {
                return res.status(400).json({
                    message: "Content cannot be empty"
                });
            }

            updateData.content = content.trim();
        }

        // Update category
        if (category !== undefined) {
            const allowedCategories = [
                "Personal",
                "Study",
                "Work",
                "Other"
            ];

            if (!allowedCategories.includes(category)) {
                return res.status(400).json({
                    message: "Invalid category"
                });
            }

            updateData.category = category;
        }

        // Check whether any field was provided
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Please provide data to update"
            });
        }

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        console.error("Update Note Error:", error);

        res.status(500).json({
            message: "Failed to update note"
        });
    }
};


// Delete Note
exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        console.error("Delete Note Error:", error);

        res.status(500).json({
            message: "Failed to delete note"
        });
    }
};
