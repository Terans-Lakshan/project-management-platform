import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";
import { generateToken } from "../utils/jwt.js";
import { Role } from "@prisma/client";

interface RegisterUserData {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export const registerUser = async (data: RegisterUserData) => {

  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role
    }
  });

  return user;
};


export const loginUser = async(
    email:string,
    password:string
)=>{

    const user = await prisma.user.findUnique({
        where:{
            email
        }
    });


    if(!user){
        throw new Error("Invalid email or password");
    }


    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );


    if(!isPasswordValid){
        throw new Error("Invalid email or password");
    }


    const token = generateToken(
        user.id,
        user.role
    );
    return {
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
        token
    };
};



export const getAllUsers = async () => {

    return await prisma.user.findMany({
        select:{
            id:true,
            name:true,
            email:true,
            role:true,
            createdAt:true
        }
    });

};


export const deleteUser = async(id:number)=>{

    return await prisma.user.delete({
        where:{
            id
        }
    });

};


export const updateUserRole = async(
    id:number,
    role:any
)=>{

    return await prisma.user.update({
        where:{
            id
        },
        data:{
            role
        }
    });

};