const mongoose = require("mongoose");

const luxuryPropertySchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        location: { type: String, required: true  },
        description: { type: String, required: true},
        price: { type: Number, required: true  },
        images: [{ type: String }],
        /* owner: { type: String, required: true  },
        email: { type: String, required: true  },
        phone: { type: Number, required: true  }, 
        propertystatus: { type: String, required: true  },
        amenities: { type: String, required: true  },
        type: { type: String, required: true  },
        area: { type: String, required: true  },
        latitude: { type: String},
        longitude: { type: String},
        maplink: {type: String}, */
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("luxuryProperty", luxuryPropertySchema);
