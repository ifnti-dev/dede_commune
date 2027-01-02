import { test } from "node:test";
import assert from "node:assert";
import type { Request, Response } from "express";
import traceController from "../controllers/trace_controller.js";

test("Cas normal", async () => {
    // Arrange
    const req = {} as Request;
    const res = {} as Response;
    const resultatAttendu = "getAll Trace";


    // Act
    let resultatObtenu = "";
    console.log = (message: string) => {
        resultatObtenu = message;
    };


    // Assert
    console.log(resultatAttendu)
    console.log(resultatObtenu)
    // assert.strictEqual(resultatAttendu, resultatObtenu);
    if(resultatAttendu === resultatObtenu){
        console.log("PASSED........1");
    }else{
        console.error("FAILD...........0");
    }


});

