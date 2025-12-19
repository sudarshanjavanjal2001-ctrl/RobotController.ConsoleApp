using System;

class Program
{
    static void Main()
    {
        var grid = CreateGrid();
        var robot = CreateRobot(grid);

        ExecuteCommands(robot, "LFFFRFFLFFFF");
        DisplayOutput(robot);
    }

    static Grid CreateGrid()
    {
        var grid = new Grid(10, 10);

        grid.AddObstacle(new Position(3, 3), new RockObstacle());
        grid.AddObstacle(new Position(5, 5), new HoleObstacle(new Position(1, 1)));
        grid.AddObstacle(new Position(7, 7), new SpinnerObstacle(180));

        return grid;
    }

    static Robot CreateRobot(Grid grid)
    {
        return new Robot(new Position(0, 0), Direction.North, grid);
    }

    static void ExecuteCommands(Robot robot, string commands)
    {
        robot.Execute(commands);
    }

    static void DisplayOutput(Robot robot)
    {
        Console.WriteLine($"Final Position: {robot.Position}");
        Console.WriteLine($"Final Direction: {robot.Direction}");

        Console.WriteLine("Traversal Path:");
        foreach (var p in robot.Path)
        {
            Console.WriteLine(p);
        }
    }
}
