// cytoscape-fcose ships no types; the package registers the "fcose" layout as a Cytoscape extension.
declare module "cytoscape-fcose" {
  import type cytoscape from "cytoscape"

  const fcose: cytoscape.Ext
  export default fcose
}
