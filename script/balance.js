const Module = require("module")
const path = require("path")

const root = path.resolve(__dirname, "..")
const mapped = {
  "@jscad/modeling": path.join(root, "packages/modeling"),
  "@jscad/array-utils": path.join(root, "packages/utils/array-utils"),
  "@jscad/io-utils": path.join(root, "packages/io/io-utils")
}
const resolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, isMain, options) {
  if (Object.prototype.hasOwnProperty.call(mapped, request)) {
    return resolveFilename.call(this, mapped[request], parent, isMain, options)
  }
  return resolveFilename.call(this, request, parent, isMain, options)
}

const modeling = require("../packages/modeling")
const { geom2, path2 } = modeling.geometries
const { center } = modeling.transforms
const { rectangle } = modeling.primitives
const { extrudeLinear } = modeling.extrusions

const show = (name, shape) => {
  const bounds = modeling.measurements.measureBoundingBox(shape)
  console.log(name, JSON.stringify(bounds))
}

const tri = geom2.fromPoints([[0, 0], [10, 0], [0, 10]])
show("旧板", center({}, tri))

const plate = rectangle({ center: [2, 1], size: [4, 2] })
show("方板", center({ weighted: true }, plate))

const elbow = geom2.fromPoints([[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]])
show("折板", center({ weighted: true }, elbow))

const block = extrudeLinear({ height: 2 }, elbow)
show("块体", center({ weighted: true }, block))

const bend = path2.fromPoints({}, [[0, 0], [10, 0], [10, 2]])
show("折线", center({ weighted: true }, bend))

show("横移", center({ weighted: true, axes: [true, false, false] }, elbow))
