import { EmployeeModel } from "../db/EmployeeModel";

class EmployeeController {
  getAllEmployee = async (
    request: express.Request,
    response: express.Response
  ) => {
    try {
      const employees = await EmployeeModel.find();
      return response.status(200).json(employees);
    } catch (error) {
      return response.sendStatus(400);
    }
  };

  getEmployee = async (
    request: express.Request,
    response: express.Response
  ) => {
    try {
      const { id } = request.params;
      const employee = await EmployeeModel.findById(id);
      return response.status(200).json({ data: employee });
    } catch (error) {
      return response.sendStatus(400);
    }
  };

  createEmployee = async (
    request: express.Request,
    response: express.Response
  ) => {
    try {
      const { name, email, mobile, dob, doj } = request.body;
      const employee = new EmployeeModel({
        name,
        email,
        mobile,
        dob,
        doj,
      });
      await employee.save();
      return response.status(200).json({ message: this.createEmployee, data: employee });
    } catch (error) {
      return response.sendStatus(400);
    }
  };
  updateEmployee = async (
    request: express.Request,
    response: express.Response
  ) => {
    try {
      const { id } = request.params;
      const { name, email, mobile, dob, doj } = request.body;
      const employee = EmployeeModel.findByIdAndUpdate(id);
      if(employee){
        employee.name = name;
        employee.email = email;
        employee.mobile = mobile;
        employee.dob = dob;
        employee.doj = doj;
        await employee.save();
        return response.status(200).json({ message: "Employee Updated", data: employee });
      }
       return response.sendStatus(400);
    } catch (error) {
      return response.sendStatus(400);
    }
  };
}
