sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/message/MessageManager"
], function (Controller, JSONModel, MessageManager) {
    "use strict";

    return Controller.extend("naruto.customdatatype.controller.View1", {

        onInit: function () {

            var oModel = new JSONModel({
                age: 25
            });
            this.getView().setModel(oModel);

            var oMessageManager = sap.ui.getCore().getMessageManager();
            oMessageManager.registerObject(this.getView(), true);
        }
    });
});
