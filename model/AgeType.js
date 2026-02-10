sap.ui.define([
    "sap/ui/model/SimpleType",
    "sap/ui/model/ValidateException"
], function (SimpleType, ValidateException) {
    "use strict";

    return SimpleType.extend("naruto.customdatatype.model.AgeType", {

        formatValue: function (oValue) {
            return oValue;
        },

        parseValue: function (oValue) {
            return oValue;
        },

        validateValue: function (oValue) {
            if (oValue < 18 || oValue > 60) {
                throw new ValidateException("Age must be between 18 and 60");
            }
        }
    });
});
