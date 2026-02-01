const Insurance = require("../models/Insurance");

/* ---------------- CREATE INSURANCE ---------------- */
exports.createInsurance = async (req, res) => {
  try {
    const insurance = new Insurance(req.body);
    await insurance.save();

    res.status(201).json({
      success: true,
      message: "Insurance created successfully",
      data: insurance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating insurance",
      error: error.message,
    });
  }
};

/* ---------------- GET ALL INSURANCE ---------------- */
exports.getAllInsurance = async (req, res) => {
  try {
    const { category, type, search, lang = "en" } = req.query;

    let filter = { isActive: true };

    if (category) filter.category = category;
    if (type) filter.type = type;

    let insuranceList = await Insurance.find(filter);

    // 🔍 Search functionality
    if (search) {
      insuranceList = insuranceList.filter((item) =>
        item.name[lang]?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 🌍 Return language-specific fields
    const formattedData = insuranceList.map((item) => ({
      _id: item._id,
      name: item.name[lang],
      shortDescription: item.shortDescription?.[lang],
      type: item.type,
      category: item.category,
      imageUrl: item.imageUrl,
      premium: item.premium,
      coverageAmount: item.coverageAmount,
    }));

    res.status(200).json({
      success: true,
      count: formattedData.length,
      data: formattedData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching insurance",
      error: error.message,
    });
  }
};

/* ---------------- GET SINGLE INSURANCE ---------------- */
exports.getInsuranceById = async (req, res) => {
  try {
    const { lang = "en" } = req.query;

    const insurance = await Insurance.findById(req.params.id);

    if (!insurance) {
      return res.status(404).json({
        success: false,
        message: "Insurance not found",
      });
    }

    const formattedData = {
      _id: insurance._id,
      name: insurance.name[lang],
      shortDescription: insurance.shortDescription?.[lang],
      detailedInformation: {
        overview: insurance.detailedInformation?.overview?.[lang],
        benefits:
          insurance.detailedInformation?.benefits?.map(
            (b) => b[lang]
          ) || [],
        eligibility:
          insurance.detailedInformation?.eligibility?.[lang],
        claimProcess:
          insurance.detailedInformation?.claimProcess?.[lang],
      },
      type: insurance.type,
      category: insurance.category,
      premium: insurance.premium,
      coverageAmount: insurance.coverageAmount,
      documentsRequired:
        insurance.documentsRequired?.map((doc) => doc[lang]) || [],
      imageUrl: insurance.imageUrl,
      createdAt: insurance.createdAt,
    };

    res.status(200).json({
      success: true,
      data: formattedData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching insurance details",
      error: error.message,
    });
  }
};

/* ---------------- UPDATE INSURANCE ---------------- */
exports.updateInsurance = async (req, res) => {
  try {
    const updated = await Insurance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Insurance not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Insurance updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating insurance",
      error: error.message,
    });
  }
};

/* ---------------- DELETE INSURANCE ---------------- */
exports.deleteInsurance = async (req, res) => {
  try {
    await Insurance.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Insurance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting insurance",
      error: error.message,
    });
  }
};
